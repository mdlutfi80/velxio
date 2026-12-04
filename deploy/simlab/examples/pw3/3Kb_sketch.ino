// DEC30182 PW3 Task3Kb (Uno B)
// Uno B: Receives potentiometer value
// controls LED and shows voltage
int potValue = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() >= 2) {
    // Rebuild the 10-bit ADC value
    byte lowB = Serial.read();
    byte highB = Serial.read();
    potValue = (highB << 8) | lowB;

    float voltage = potValue * (5.0 / 1023.0);

    // Print voltage to Serial Monitor
    Serial.print("Voltage from Uno A: ");
    Serial.print(voltage);
    Serial.println(" V");
    delay(500);
  }
}
