// DEC30182 PW5 Task5A_Master (Uno A)
#include <SPI.h>

const int buttonPin = 2;
bool lastState = HIGH;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);  // Button input with internal pull-up
  pinMode(10, OUTPUT);               // SS pin must be OUTPUT in master mode
  digitalWrite(10, HIGH);            // SS HIGH = inactive

  SPI.begin();                       // Start SPI as master
  Serial.begin(9600);
  Serial.println("SPI Master Ready - Press button to toggle LED");
}

void loop() {
  bool currentState = digitalRead(buttonPin);

  // Detect button press (falling edge)
  if (lastState == HIGH && currentState == LOW) {
    digitalWrite(10, LOW);           // Select slave
    SPI.transfer('T');               // Send toggle command
    digitalWrite(10, HIGH);          // Deselect slave
    Serial.println("Button pressed - Sent toggle command");
    delay(300);                      // Debounce delay
  }

  lastState = currentState;
}
