// DEC30182 Embedded System Applications - Practical Work 1
// Task 1F: Blink an LED at pin 3 using the Arduino framework
// Circuit: pin 3 -> LED -> 330 ohm -> GND

void setup() {
  // put your setup code here, to run once:
  pinMode(3, OUTPUT);      //set pin 3 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  digitalWrite(3, HIGH);   //make pin 3 High
  delay(500);
  digitalWrite(3, LOW);    //make pin 3 Low
  delay(500);
}
