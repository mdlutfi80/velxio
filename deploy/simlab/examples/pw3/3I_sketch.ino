// DEC30182 PW3 Task3I (same program on Uno A and Uno B)
// Uno A: Button controls LED on Uno B
// Uno B: Button controls LED on Uno A
int buttonPin = 2;
int ledPin = 8;
bool ledState = LOW;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    Serial.write('1');   // Send toggle command
    delay(300);          // Debounce
  }

  if (Serial.available()) {
    char cmd = Serial.read();
    if (cmd == '1') {
      ledState = !ledState;
      digitalWrite(ledPin, ledState);
    }
  }
}
