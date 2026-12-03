// DEC30182 PW5 Task5C_Master (Uno A)
#include <SPI.h>

const int buttonPin = 2;
const int ledPin = 7;

bool ledState = LOW;
bool lastButton = HIGH;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);

  pinMode(10, OUTPUT);
  digitalWrite(10, HIGH); // SS inactive

  SPI.begin();
  Serial.begin(9600);
  Serial.println("SPI Master Ready");
}

void loop() {
  bool buttonState = digitalRead(buttonPin);
  char sendData = 'N'; // Default: No command

  // Send 'T' when button is pressed
  if (lastButton == HIGH && buttonState == LOW) {
    sendData = 'T';
    Serial.println("Master button pressed - sending 'T'");
    delay(200); // debounce
  }

  // Exchange data
  digitalWrite(10, LOW);
  char received = SPI.transfer(sendData);
  digitalWrite(10, HIGH);

  // If Slave sends 'T', toggle LED
  if (received == 'T') {
    ledState = !ledState;
    digitalWrite(ledPin, ledState);
    Serial.println("Master LED toggled by Slave");
  }

  lastButton = buttonState;
}
