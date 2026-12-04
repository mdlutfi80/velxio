// DEC30182 Embedded System Applications - Practical Work 1
// Task 1G: Push button controls an LED (register access)
// Circuit: push button at pin 8 (PB0) to GND, LED + 330 ohm at pin 9 (PB1)

void setup() {
  // put your setup code here, to run once:
  DDRB &= ~(1<<0);   //set PB0 as input
  PORTB |= (1<<0);   //enable PB0 pull-up resistor
  DDRB |= (1<<1);    //set PB1 as output
}

void loop() {
  // put your main code here, to run repeatedly:
  if (!(PINB & (1<<0))) {   //check if PB0 Low
    PORTB |= (1<<1);        //set PB1 High
  }
  else {                    //PB0 High
    PORTB &= ~(1<<1);       //set PB1 Low
  }
}
