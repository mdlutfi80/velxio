// DEC30182 Embedded System Applications - Practical Work 1
// Task 1E: Turn ON an LED at pin 2 using the Arduino framework
// Circuit: pin 2 -> LED -> 330 ohm -> GND

void setup() {
  // put your setup code here, to run once:
  pinMode(2, OUTPUT);      //set pin 2 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  digitalWrite(2, HIGH);   //make pin 2 High
}
