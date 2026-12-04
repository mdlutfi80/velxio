// DEC30182 Embedded System Applications - Practical Work 1
// Task 1C: Blink an LED at PD3 using register access
// Circuit: PD3 (pin 3) -> LED -> 330 ohm -> GND

void setup() {
  // put your setup code here, to run once:
  DDRD |= (1<<3);     //Set PD3 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  PORTD |= (1<<3);    //Make PD3 High
  delay(500);
  PORTD &= ~(1<<3);   //Make PD3 Low
  delay(500);
}
