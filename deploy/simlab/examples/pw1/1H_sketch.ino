// DEC30182 Embedded System Applications - Practical Work 1
// Task 1H: Two push buttons control two LEDs (register access)
// Circuit: buttons at PB2 (pin 10) and PB3 (pin 11) to GND,
//          LEDs + 330 ohm at PB4 (pin 12) and PB5 (pin 13)

void setup() {
  // put your setup code here, to run once:
  //set PB2 and PB3 as input
  DDRB &= ~((1<<2) | (1<<3));
  //enable PB2 and PB3 pull-up resistor
  PORTB |= (1<<2) | (1<<3);
  //set PB4 and PB5 as output
  DDRB |= (1<<4) | (1<<5);
}

void loop() {
  // put your main code here, to run repeatedly:
  //read PB2 and PB3
  byte sw1 = (PINB & (1<<2));
  byte sw2 = (PINB & (1<<3));
  //PB2 Low, PB3 High
  if (!sw1 && sw2) {
    //PB4 High, PB5 Low
    PORTB |= (1<<4);
    PORTB &= ~(1<<5);
  }
  //PB3 Low, PB2 High
  else if (!sw2 && sw1) {
    //PB5 High, PB4 Low
    PORTB |= (1<<5);
    PORTB &= ~(1<<4);
  }
  //other sw condition
  else {
    //PB4 and PB5 Low
    PORTB &= ~((1<<4) | (1<<5));
  }
}
