// DEC30182 Embedded System Applications - Practical Work 1
// Task 1I: Push button controls an LED (Arduino framework)
// Circuit: push button at pin 8 to GND, LED + 330 ohm at pin 9

//Pin connected to LED
const int ledPin = 9;
//Pin connected to switch
const int switchPin = 8;

void setup() {
  // put your setup code here, to run once:
  //Set LED pin as output
  pinMode(ledPin, OUTPUT);
  //Set switch pin as input with internal pull-up
  pinMode(switchPin, INPUT_PULLUP);
}

void loop() {
  // put your main code here, to run repeatedly:
  //Read switch state
  int switchState = digitalRead(switchPin);
  if (switchState == LOW) {
    //Switch closed: turn LED on
    digitalWrite(ledPin, HIGH);
  } else {
    //Switch open: turn LED off
    digitalWrite(ledPin, LOW);
  }
}
