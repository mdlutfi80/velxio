// DEC30182 PW5 Task5C_Slave (Uno B)
#include <SPI.h>

const int buttonPin = 2;
const int ledPin = 7;

volatile char receivedData = 'N';
bool ledState = LOW;
bool lastButton = HIGH;

void setup() {
  pinMode(MISO, OUTPUT);
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);

  SPCR |= _BV(SPE);
  SPI.attachInterrupt();
  Serial.begin(9600);
  Serial.println("SPI Slave Ready");
}

ISR(SPI_STC_vect) {
  receivedData = SPDR; // Receive from Master

  // Send 'T' if button pressed, else 'N'
  char sendData = 'N';
  if (digitalRead(buttonPin) == LOW && lastButton == HIGH) {
    sendData = 'T';
    Serial.println("Slave button pressed - sending 'T'");
  }
  SPDR = sendData;
  lastButton = digitalRead(buttonPin);
}

void loop() {
  // If Master sends 'T', toggle LED
  if (receivedData == 'T') {
    ledState = !ledState;
    digitalWrite(ledPin, ledState);
    Serial.println("Slave LED toggled by Master");
    receivedData = 'N';
  }
}
