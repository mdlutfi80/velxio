// DEC30182 PW3 Task3Mb (Uno B)
// Uno B: Receives temperature from Uno A
// shows it on Serial Monitor
int tempInt = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() >= 2) {
    // Read 2 bytes from Uno A
    byte lowB = Serial.read();
    byte highB = Serial.read();
    // Reconstruct integer temperature
    tempInt = (highB << 8) | lowB;

    // Show temperature in °C
    Serial.print("Temperature from Uno A: ");
    Serial.print(tempInt);
    Serial.println(" °C");
  }
}
