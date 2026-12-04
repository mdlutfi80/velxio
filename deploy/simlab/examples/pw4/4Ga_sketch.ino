// DEC30182 PW4 Task4Ga (Uno A, Master)
#include <Wire.h>

int buttonPin = 2;
int lastButtonState = HIGH;

void setup() {
  Wire.begin(); // Master mode
  pinMode(buttonPin, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int buttonState = digitalRead(buttonPin);

  // Detect button press (falling edge)
  if (lastButtonState == HIGH && buttonState == LOW) {
    Wire.beginTransmission(8); // Send to slave address 8
    Wire.write(1);             // Send "toggle" command
    Wire.endTransmission();
    Serial.println("Sent: TOGGLE");
    delay(200); // debounce
  }

  lastButtonState = buttonState;
}
