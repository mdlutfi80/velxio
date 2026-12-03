// DEC30182 PW5 Task5A_Slave (Uno B)
#include <SPI.h>

volatile char receivedData = 0;
bool ledState = LOW;  // current LED state

void setup() {
  pinMode(MISO, OUTPUT);   // Required for SPI slave
  pinMode(7, OUTPUT);      // LED pin
  SPCR |= _BV(SPE);        // turn on SPI in slave mode
  SPI.attachInterrupt();   // Enable SPI interrupt
  Serial.begin(9600);
  Serial.println("SPI Slave Ready");
}

ISR(SPI_STC_vect) {
  receivedData = SPDR; // Read SPI data register
}

void loop() {
  if (receivedData == 'T') {
    ledState = !ledState;           // Toggle LED state
    digitalWrite(7, ledState);
    Serial.print("LED toggled: ");
    Serial.println(ledState ? "ON" : "OFF");
    receivedData = 0;               // Reset after handling
  }
}
