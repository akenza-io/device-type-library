function bytesToFloat(bytesToDecode) {
  // Assume LSB (least significant byte first).
  const bits = bytesToDecode[0] << 24 | bytesToDecode[1] << 16 | bytesToDecode[2] << 8 | bytesToDecode[3];

  const sign = (bits >>> 31 === 0) ? 1.0 : -1.0;
  const e = bits >>> 23 & 0xff;
  const m = (e === 0) ? (bits & 0x7fffff) << 1 : (bits & 0x7fffff) | 0x800000;
  if (e === 0xff) {
    if ((bits & 0x7fffff) === 0) {
      return sign / 0;
    }
    return null;

  }
  const f = sign * m * Math.pow(2, e - 150);
  return f;
}

function measuredDistanceUnit(byte, value) {
  let unit = "UNKNOWN";
  switch (byte) {
    case 0x2C:
      unit = "FEET";
      value /= 3.281;
      break;
    case 0x2D:
      unit = "METERS";
      break;
    case 0x2F:
      unit = "INCHES";
      value /= 39.37;
      break;
    case 0x31:
      unit = "MILLIMETERS";
      value /= 1000
      break;
    default:
      break;
  }
  return value;
}

function measuredTemperatureUnit(byte, value) {
  let unit = "UNKNOWN";
  switch (byte) {
    case 0x20:
      unit = "TEMPERATURE";
      break;
    case 0x21:
      unit = "FAHRENHEIT";
      value = (value - 32) * 5 / 9;
      break;
    default:
      break;
  }
  return value;
}

function namurStatus(status) {
  let namur = "NONE";
  switch (status) {
    case 0:
      namur = "GOOD";
      break;
    case 1:
      namur = "FUNCTION_CHECK";
      break;
    case 2:
      namur = "MAINTENANCE_REQUEST";
      break;
    case 3:
      namur = "OUT_OF_SPECIFICATION";
      break;
    case 4:
      namur = "FAILURE";
      break;
    default:
      break;
  }
  return namur;
}

function hex2ascii(hex) {
  let str = "";
  for (let i = 0; i < hex.length; i += 2) {
    const charCode = parseInt(hex.substring(i, i + 2), 16);
    // Skip NUL padding of fixed length string fields
    if (charCode !== 0) {
      str += String.fromCharCode(charCode);
    }
  }
  return str.trim();
}

function consume(event) {
  const payload = event.data.payloadHex;
  const bits = Bits.hexToBits(payload);
  const bytes = Hex.hexToBytes(payload);
  let topic = "default";
  let gps = {};
  let lifecycle = {};

  const packetType = bytes[0];
  switch (packetType) {
    case 0x06: {
      lifecycle.changeCounter = Bits.bitsToUnsigned(bits.substring(8, 24));
      let distanceUnit = Bits.bitsToUnsigned(bits.substring(24, 32));

      lifecycle.radio = Bits.bitsToUnsigned(bits.substring(32, 40));
      let temperatureUnit = Bits.bitsToUnsigned(bits.substring(40, 48));
      let latitude = bytesToFloat(bytes.slice(6, 10));
      let longitude = bytesToFloat(bytes.slice(10, 14));

      if (latitude !== null && longitude !== null) {
        gps.latitude = latitude;
        gps.longitude = longitude;
        emit("sample", { data: gps, topic: "gps" });
      }
      const numberOfPackets = Bits.bitsToUnsigned(bits.substring(112, 120));
      let pointer = 120;
      for (let packet = 0; packet < numberOfPackets; packet++) {
        let data = {};
        let timestamp = new Date(Bits.bitsToUnsigned(bits.substring(pointer, pointer += 32)) * 1000).toISOString();
        let distance = bytesToFloat(bytes.slice(pointer / 8, (pointer += 32) / 8));
        data.distance = measuredDistanceUnit(distanceUnit, distance); // Normalise to meters
        lifecycle.namurStatus = namurStatus(Bits.bitsToUnsigned(bits.substring(pointer, pointer += 8)));
        lifecycle.batteryLevel = Bits.bitsToUnsigned(bits.substring(pointer, pointer += 8));
        pointer += 32; // 32 Detailed state // No translation
        let temperature = Bits.bitsToSigned(bits.substring(pointer, pointer += 16)) / 10;
        data.temperature = measuredTemperatureUnit(temperatureUnit, temperature);
        data.orientation = Bits.bitsToSigned(bits.substring(pointer, pointer += 8));
        emit("sample", { data, topic, timestamp });
        emit("sample", { data: lifecycle, topic: "lifecycle", timestamp });
      }
      break;
    }
    case 0x07: {
      lifecycle.changeCounter = Bits.bitsToUnsigned(bits.substring(8, 24));
      let distanceUnit = Bits.bitsToUnsigned(bits.substring(24, 32));
      lifecycle.radio = Bits.bitsToUnsigned(bits.substring(32, 40));
      // Scaling 8 but what will get scaled
      let temperatureUnit = Bits.bitsToUnsigned(bits.substring(48, 56));
      let latitude = bytesToFloat(bytes.slice(7, 11));
      let longitude = bytesToFloat(bytes.slice(11, 15));

      if (latitude !== null && longitude !== null) {
        gps.latitude = latitude;
        gps.longitude = longitude;
        emit("sample", { data: gps, topic: "gps" });
      }
      const numberOfPackets = Bits.bitsToUnsigned(bits.substring(120, 128));
      let pointer = 128;
      for (let packet = 0; packet < numberOfPackets; packet++) {
        let data = {};
        let timestamp = new Date(Bits.bitsToUnsigned(bits.substring(pointer, pointer += 32)) * 1000).toISOString();
        let distance = bytesToFloat(bytes.slice(pointer / 8, (pointer += 32) / 8));
        data.distance = measuredDistanceUnit(distanceUnit, distance); // Normalise to meters
        data.fillLevel = Bits.bitsToUnsigned(bits.substring(pointer, pointer += 16)) / 1000;
        data.fillLevelLinear = Bits.bitsToUnsigned(bits.substring(pointer, pointer += 16)) / 1000;
        pointer += 32; // valueScaled 32

        lifecycle.namurStatus = namurStatus(Bits.bitsToUnsigned(bits.substring(pointer, pointer += 8)));
        lifecycle.batteryLevel = Bits.bitsToUnsigned(bits.substring(pointer, pointer += 8));
        pointer += 32; // 32 Detailed state // No translation
        let temperature = Bits.bitsToSigned(bits.substring(pointer, pointer += 16)) / 10;
        data.temperature = measuredTemperatureUnit(temperatureUnit, temperature);
        data.orientation = Bits.bitsToSigned(bits.substring(pointer, pointer += 8));
        emit("sample", { data, topic, timestamp });
        emit("sample", { data: lifecycle, topic: "lifecycle", timestamp });
      }
      break;
    }
    case 0x08: {
      let system = {};
      system.dtmId = payload.substring(2, 10);
      system.manufacturerId = payload.substring(10, 18);
      // Device type 32
      system.deviceActivated = !!Bits.bitsToUnsigned(bits.substring(104, 112));

      system.activeWeekdays = {};
      system.activeWeekdays.sunday = !!Bits.bitsToUnsigned(bits.substring(112, 113));
      system.activeWeekdays.saturday = !!Bits.bitsToUnsigned(bits.substring(113, 114));
      system.activeWeekdays.friday = !!Bits.bitsToUnsigned(bits.substring(114, 115));
      system.activeWeekdays.thursday = !!Bits.bitsToUnsigned(bits.substring(115, 116));
      system.activeWeekdays.wednesday = !!Bits.bitsToUnsigned(bits.substring(116, 117));
      system.activeWeekdays.tuesday = !!Bits.bitsToUnsigned(bits.substring(117, 118));
      system.activeWeekdays.monday = !!Bits.bitsToUnsigned(bits.substring(118, 119));

      let startTime = Bits.bitsToUnsigned(bits.substring(119, 130)); // Minutes since 00:00
      system.startTime = String(Math.floor(startTime / 60)).padStart(2, "0") + ":" + String(Math.floor(startTime % 60)).padStart(2, "0");
      let endTime = Bits.bitsToUnsigned(bits.substring(130, 141));
      system.endTime = String(Math.floor(endTime / 60)).padStart(2, "0") + ":" + String(Math.floor(endTime % 60)).padStart(2, "0");
      system.sampleInterval = Bits.bitsToUnsigned(bits.substring(141, 152));
      // Unused 5
      system.sendInterval = Bits.bitsToUnsigned(bits.substring(157, 168));

      system.softwareVersion = hex2ascii(payload.substring(42, 80));
      system.simId = payload.substring(80, 100);
      system.deviceName = hex2ascii(payload.substring(100, 138));
      system.deviceTag = hex2ascii(payload.substring(138, 176));
      system.scaleMin = Bits.bitsToUnsigned(bits.substring(704, 736));
      system.scaleMax = Bits.bitsToUnsigned(bits.substring(736, 768));
      emit("sample", { data: system, topic: "system" });
      break;
    }
  }
}
