// DEC30182 PW3 Task3Ma (Uno A)
// Uno A: Reads LM35 temperature sensor
// using internal 1.1V reference
// Sends integer temperature value to Uno B via UART

int sensorPin = A0;
int sensorValue = 0;

void setup() {
  Serial.begin(9600);

  // Use internal 1.1V reference
  analogReference(INTERNAL);
}

void loop() {
  sensorValue = analogRead(sensorPin);

  // Convert ADC reading to voltage
  float voltage = sensorValue * (1.1 / 1023.0);

  // LM35 outputs 10 mV per °C -> 0.01 V = 1 °C
  float temperatureC = voltage * 100.0;

  // Send integer temperature value as 2 bytes
  int tempInt = (int)temperatureC;
  Serial.write(lowByte(tempInt));
  Serial.write(highByte(tempInt));

  delay(500);
}
