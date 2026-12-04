// DEC30182 PW3 Task3Ka (Uno A)
// Uno A: Reads potentiometer
// sends voltage value (as 2 bytes)
int potValue = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  potValue = analogRead(A0);

  // Send two bytes (raw value)
  Serial.write(lowByte(potValue));
  Serial.write(highByte(potValue));

  delay(500);
}
