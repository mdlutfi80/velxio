// DEC30182 PW4 Task4Gb (Uno B, Slave)
#include <Wire.h>

int ledPin = 8;
bool ledState = LOW;

void setup() {
  Wire.begin(8);                // Join the bus as slave address 8
  Wire.onReceive(receiveEvent);
  pinMode(ledPin, OUTPUT);
  digitalWrite(ledPin, ledState);
  Serial.begin(9600);
}

void loop() {

}

void receiveEvent(int howMany) {
  while (Wire.available()) {
    int command = Wire.read();
    if (command == 1) {
      ledState = !ledState;
      digitalWrite(ledPin, ledState);
      Serial.print("LED State: ");
      Serial.println(ledState ? "ON" : "OFF");
    }
  }
}
