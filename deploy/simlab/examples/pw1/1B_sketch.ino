// DEC30182 Embedded System Applications - Practical Work 1
// Task 1B: Turn ON two LEDs at PD4 and PD5 using register access
// Circuit: PD4 (pin 4) and PD5 (pin 5) -> LED -> 330 ohm -> GND

void setup() {
  // put your setup code here, to run once:
  DDRD |= (1<<4) | (1<<5);   //Set PD4 & PD5 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  PORTD |= (1<<4) | (1<<5);  //Make PD4 & PD5 High
}
