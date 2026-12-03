// LM35 precision centigrade temperature sensor for Velxio.
// VOUT = 10 mV per degree Celsius (25 C -> 0.25 V). Set "Temperature" in the
// chip's attributes (right-click the chip) before Run.
#include "velxio-chip.h"
#include <stdlib.h>

typedef struct {
  vx_pin vout;
  vx_attr temperature;
} chip_state_t;

static void update(void *user_data) {
  chip_state_t *s = (chip_state_t *)user_data;
  vx_pin_dac_write(s->vout, vx_attr_read(s->temperature) * 0.01);
}

void chip_setup(void) {
  chip_state_t *s = (chip_state_t *)malloc(sizeof(chip_state_t));
  s->vout = vx_pin_register("VOUT", VX_ANALOG);
  s->temperature = vx_attr_register("temperature", 25.0);
  update(s);
  vx_timer t = vx_timer_create(update, s);
  vx_timer_start(t, 10000000ULL, true);   // every 10 ms, so a changed attribute shows
}
