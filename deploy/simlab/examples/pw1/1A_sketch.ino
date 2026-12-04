// DEC30182 Embedded System Applications - Practical Work 1
// Task 1A: Turn ON an LED at PD2 using register access
// Circuit: Arduino pin 2 (PD2) -> LED anode, LED cathode -> 330 ohm -> GND

void setup() {
  // put your setup code here, to run once:
  DDRD |= (1<<2);   //Set pin PD2 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  PORTD |= (1<<2);  //Make pin PD2 High
}
