// DEC30182 Embedded System Applications - Practical Work 1
// Task 1J: Two push buttons control two LEDs (Arduino framework)
// Circuit: switches at pins 10 and 11 to GND, LEDs + 330 ohm at pins 13 and 12

const int switch1Pin = 10;
const int switch2Pin = 11;
const int led1Pin = 13;
const int led2Pin = 12;

void setup() {
  // put your setup code here, to run once:
  pinMode(switch1Pin, INPUT_PULLUP);
  pinMode(switch2Pin, INPUT_PULLUP);
  pinMode(led1Pin, OUTPUT);
  pinMode(led2Pin, OUTPUT);
}

void loop() {
  // put your main code here, to run repeatedly:
  int switch1State = digitalRead(switch1Pin);
  int switch2State = digitalRead(switch2Pin);
  if (switch1State == LOW) {
    //Switch 1 closed: LED1 on, LED2 off
    digitalWrite(led1Pin, HIGH);
    digitalWrite(led2Pin, LOW);
  } else if (switch2State == LOW) {
    //Switch 2 closed: LED2 on, LED1 off
    digitalWrite(led2Pin, HIGH);
    digitalWrite(led1Pin, LOW);
  } else {
    //Other switch operation: both LEDs off
    digitalWrite(led1Pin, LOW);
    digitalWrite(led2Pin, LOW);
  }
}
