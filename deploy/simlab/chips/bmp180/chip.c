// BMP180 barometric pressure / temperature sensor for Velxio, I2C address 0x77.
// Behaves like the real part for the Adafruit BMP085 library: chip id 0x55, the
// datasheet's example calibration EEPROM, and raw readings (UT, UP) worked back
// from the Temperature / Pressure attributes with the datasheet's own formulas.
#include "velxio-chip.h"
#include <stdint.h>
#include <stdlib.h>

static const int16_t AC1 = 408, AC2 = -72, AC3 = -14383, B1 = 6190, B2 = 4, MB = -32768, MC = -8711, MD = 2868;
static const uint16_t AC4 = 32741, AC5 = 32757, AC6 = 23153;

typedef struct {
  uint8_t reg;
  int first;
  uint8_t mem[256];
  vx_attr t_attr, p_attr;
} chip_t;

static int32_t b5_of(int32_t ut) {
  int32_t x1 = ((ut - (int32_t)AC6) * (int32_t)AC5) >> 15;
  int32_t x2 = ((int32_t)MC * 2048) / (x1 + (int32_t)MD);
  return x1 + x2;
}
static int32_t pressure_of(int32_t up, int32_t b5, uint8_t oss) {
  int32_t b6 = b5 - 4000;
  int32_t x1 = ((int32_t)B2 * ((b6 * b6) >> 12)) >> 11;
  int32_t x2 = ((int32_t)AC2 * b6) >> 11;
  int32_t x3 = x1 + x2;
  int32_t b3 = ((((int32_t)AC1 * 4 + x3) * (1 << oss)) + 2) / 4;
  x1 = ((int32_t)AC3 * b6) >> 13;
  x2 = ((int32_t)B1 * ((b6 * b6) >> 12)) >> 16;
  x3 = ((x1 + x2) + 2) >> 2;
  uint32_t b4 = ((uint32_t)AC4 * (uint32_t)(x3 + 32768)) >> 15;
  uint32_t b7 = ((uint32_t)up - b3) * (uint32_t)(50000UL >> oss);
  int32_t p = (b7 < 0x80000000) ? (int32_t)((b7 * 2) / b4) : (int32_t)((b7 / b4) * 2);
  x1 = (p >> 8) * (p >> 8);
  x1 = (x1 * 3038) >> 16;
  x2 = (-7357 * p) >> 16;
  return p + ((x1 + x2 + (int32_t)3791) >> 4);
}
static int32_t ut_for(float t) {          // T(0.1 C) = (B5 + 8) >> 4, B5 rises with UT
  int32_t want = (int32_t)(t * 10.0f + (t >= 0 ? 0.5f : -0.5f)), lo = 0, hi = 65535;
  while (lo < hi) { int32_t mid = (lo + hi) / 2; if (((b5_of(mid) + 8) >> 4) < want) lo = mid + 1; else hi = mid; }
  return lo;
}
static int32_t up_for(float p, int32_t b5, uint8_t oss) {
  int32_t want = (int32_t)p, lo = 0, hi = (1 << (16 + oss)) - 1;
  while (lo < hi) { int32_t mid = (lo + hi) / 2; if (pressure_of(mid, b5, oss) < want) lo = mid + 1; else hi = mid; }
  return lo;
}

static void measure(chip_t *c, uint8_t cmd) {
  float t = (float)vx_attr_read(c->t_attr), p = (float)vx_attr_read(c->p_attr);
  int32_t ut = ut_for(t);
  if (cmd == 0x2E) {
    c->mem[0xF6] = (ut >> 8) & 0xFF; c->mem[0xF7] = ut & 0xFF; c->mem[0xF8] = 0;
  } else if ((cmd & 0x3F) == 0x34) {
    uint8_t oss = (cmd >> 6) & 3;
    int32_t up = up_for(p, b5_of(ut), oss);
    uint32_t raw = (uint32_t)up << (8 - oss);
    c->mem[0xF6] = (raw >> 16) & 0xFF; c->mem[0xF7] = (raw >> 8) & 0xFF; c->mem[0xF8] = raw & 0xFF;
  }
}

static bool on_connect(void *u, uint8_t address, bool read) { (void)address; (void)read; ((chip_t *)u)->first = 1; return true; }
static uint8_t on_read(void *u) { chip_t *c = (chip_t *)u; return c->mem[c->reg++]; }
static bool on_write(void *u, uint8_t data) {
  chip_t *c = (chip_t *)u;
  if (c->first) { c->reg = data; c->first = 0; return true; }
  c->mem[c->reg] = data;
  if (c->reg == 0xF4) measure(c, data);
  c->reg++;
  return true;
}
static void on_stop(void *u) { ((chip_t *)u)->first = 1; }

static void put16(chip_t *c, uint8_t r, uint16_t v) { c->mem[r] = v >> 8; c->mem[r + 1] = v & 0xFF; }

void chip_setup(void) {
  chip_t *c = (chip_t *)calloc(1, sizeof(chip_t));
  c->t_attr = vx_attr_register("temperature", 28.0);
  c->p_attr = vx_attr_register("pressure", 100800.0);
  c->first = 1;
  c->mem[0xD0] = 0x55;
  put16(c, 0xAA, (uint16_t)AC1); put16(c, 0xAC, (uint16_t)AC2); put16(c, 0xAE, (uint16_t)AC3);
  put16(c, 0xB0, AC4); put16(c, 0xB2, AC5); put16(c, 0xB4, AC6);
  put16(c, 0xB6, (uint16_t)B1); put16(c, 0xB8, (uint16_t)B2); put16(c, 0xBA, (uint16_t)MB);
  put16(c, 0xBC, (uint16_t)MC); put16(c, 0xBE, (uint16_t)MD);
  vx_i2c_config cfg = {0};
  cfg.address = 0x77;
  cfg.scl = vx_pin_register("SCL", VX_INPUT);
  cfg.sda = vx_pin_register("SDA", VX_INPUT);
  cfg.on_connect = on_connect;
  cfg.on_read = on_read;
  cfg.on_write = on_write;
  cfg.on_stop = on_stop;
  cfg.user_data = c;
  vx_i2c_attach(&cfg);
}
