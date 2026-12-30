# MiniSat 9 · optional device update

The dashboard works with existing telemetry. This update adds device uptime, free heap and a sampled Firebase archive. Keep your current sketch as a backup.

1. In Firebase Authentication, identify the reader and ESP32 user IDs. In Realtime Database → Rules, back up your current rules. Copy only the history branch from database.rules.example.json into cansat alongside telemetry, replacing both UID placeholders with those IDs. Preserve unrelated rules. Check that no parent grants broader access. Test reader read, device create and denial of anonymous access and viewer writes in the Rules Playground before publishing.
2. Download MiniSat9.zip from this folder and extract it. Open MiniSat9/MiniSat9.ino in Arduino IDE using your ESP32 board and existing Adafruit BMP280, Adafruit Unified Sensor, DHT sensor library and ArduinoJson dependencies.
3. Fill the four blank values in Secrets.h locally using your hotspot and ESP32 device account. Never commit your filled file. This sketch targets the existing CanSat-Mission-Control Firebase project.
4. Upload over USB. Leave the device still through calibration. At 115200 baud look for Firebase upload OK and History snapshot OK. An archive error leaves live uploads enabled.
5. On the dashboard connect to Firebase with the reader account, then open Mission logs → Load Firebase history. Each device boot starts a new archive on its first successful upload. This saves one reading about every 15 seconds while online. A connection gap can leave missing readings. There is no upload of previous local sessions.
6. Review storage periodically. Delete old history sessions in the Firebase console as needed. Delete local copy in Mission logs affects this browser only. Local sessions contain readings and timestamps, not credentials. They can be seen by others sharing the same browser profile. Use a separate profile on a shared computer.
