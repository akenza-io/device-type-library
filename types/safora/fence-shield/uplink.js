/**
 * Safora Fence Shield v1.4 — Akenza uplink decoder
 *
 * FPort map:
 *   11 heartbeat_high  → default + lifecycle
 *   12 heartbeat_low   → default + lifecycle
 *   13 fence_high      → default + lifecycle
 *   14 fence_low       → default + lifecycle
 *   15 motion          → motion
 *   16 parameter_report→ parameter
 *
 * Telemetry packing (3 bytes, ports 11–14):
 *   fence[11:0] | battery[11:0]
 *   byte0 = fence >> 4
 *   byte1 = (fence & 0xF) << 4 | battery >> 8
 *   byte2 = battery & 0xFF
 *   fence on wire is ADC pin mV; multiply by 4.469 to get volts.
 *   battery on wire is calibrated mV (12-bit, max 4095).
 *
 * Parameter report (port 16): TLV stream of parameter ID + value bytes.
 */

// LiFePO4 discharge curve (mV → SoC %)
const LIFEPO4_CURVE = [
  { v: 3450.0, soc: 100 },
  { v: 3418.0, soc: 99.9 },
  { v: 3373.0, soc: 99.8 },
  { v: 3348.0, soc: 99.7 },
  { v: 3319.0, soc: 98.7 },
  { v: 3262.0, soc: 37.6 },
  { v: 3234.0, soc: 26.8 },
  { v: 3150.0, soc: 10.5 },
  { v: 3098.0, soc: 8.5 },
  { v: 3008.0, soc: 6.3 },
  { v: 2904.0, soc: 4.5 },
  { v: 2777.0, soc: 3 },
  { v: 2651.0, soc: 2 },
  { v: 2550.0, soc: 1.6 },
  { v: 2340.0, soc: 0.8 },
  { v: 2048.0, soc: 0 },
];

function voltageToSoc(mV) {
  if (mV >= LIFEPO4_CURVE[0].v) return 100;
  if (mV <= LIFEPO4_CURVE[LIFEPO4_CURVE.length - 1].v) return 0;
  for (let i = 0; i < LIFEPO4_CURVE.length - 1; i++) {
    const high = LIFEPO4_CURVE[i];
    const low = LIFEPO4_CURVE[i + 1];
    if (mV <= high.v && mV >= low.v) {
      const ratio = (mV - low.v) / (high.v - low.v);
      return Math.round(low.soc + ratio * (high.soc - low.soc));
    }
  }
  return 0;
}

// Parameter table: ID → { name (camelCase), len (bytes on wire) }
// measure_interval_ds: raw deciseconds (value × 10 s = interval in seconds)
// fence_pulse_ms, fence_early_stop_ms: wire value is ms / 100 (decoded × 100 → ms)
// fence_trigger / fence_untrigger: volts (same scale as decoded telemetry voltage)
// low_bat_trigger / low_bat_untrigger: battery mV thresholds
// motion_enabled: boolean (0 / 1)
// firmware_version: 3-byte big-endian → "VMAJOR.MINOR.PATCH"
const PARAMETERS = {
  1: { name: "measureIntervalDs", len: 1 },
  2: { name: "hbDivisor", len: 1 },
  3: { name: "confirmedHbDivisor", len: 1 },
  4: { name: "fenceTrigger", len: 2 },
  5: { name: "fenceUntrigger", len: 2 },
  6: { name: "lowBatTrigger", len: 2 },
  7: { name: "lowBatUntrigger", len: 2 },
  8: { name: "motionEnabled", len: 1 },
  9: { name: "fencePulseMs", len: 1 },
  10: { name: "fenceEarlyStopMs", len: 1 },
  11: { name: "fenceLowCount", len: 2 },
  20: { name: "imuWomThreshold", len: 1 },
  24: { name: "imuWomDuration", len: 1 },
  30: { name: "txPowerDbm", len: 1 },
  100: { name: "firmwareVersion", len: 3 },
};

function decodeParameterReport(bytes) {
  const result = {};
  let i = 0;

  while (i < bytes.length) {
    const id = bytes[i++];
    const info = PARAMETERS[id];

    if (!info) break;
    if (i + info.len > bytes.length) break;

    let value = 0;
    for (let j = 0; j < info.len; j++) {
      value = (value << 8) | bytes[i++];
    }

    if (id === 8) {
      result[info.name] = value === 1;
    } else if (id === 9 || id === 10) {
      result[info.name] = value * 100;
    } else if (id === 100) {
      result[info.name] =
        "V" +
        ((value >> 16) & 0xff) +
        "." +
        ((value >> 8) & 0xff) +
        "." +
        (value & 0xff);
    } else {
      result[info.name] = value;
    }
  }

  return result;
}

const UPLINK_TYPE_MAP = {
  11: "heartbeat_high",
  12: "heartbeat_low",
  13: "fence_high",
  14: "fence_low",
  15: "motion",
  16: "parameter_report",
};

function consume(event) {
  const payloadHex = event.data.payloadHex;
  const port = event.data.port;
  const bytes = Hex.hexToBytes(payloadHex);

  if (!bytes || bytes.length === 0) return;

  const type = UPLINK_TYPE_MAP[port];
  if (!type) return;

  // Parameter report (port 16)
  if (type === "parameter_report") {
    emit("sample", {
      data: { type, ...decodeParameterReport(bytes) },
      topic: "parameter",
    });
    return;
  }

  // Motion / tamper alert (port 15)
  if (type === "motion") {
    emit("sample", {
      data: { type, version: "v1.4" },
      topic: "motion",
    });
    return;
  }

  // Telemetry (ports 11–14, 3 bytes)
  if (bytes.length !== 3) return;

  const fenceRaw = (bytes[0] << 4) | (bytes[1] >> 4);
  const voltage = Math.round(fenceRaw * 4.469);

  const batteryRaw = ((bytes[1] & 0x0f) << 8) | bytes[2];
  const batteryVoltage = batteryRaw / 1000;
  const batteryLevel = voltageToSoc(batteryRaw);

  emit("sample", {
    data: { type, voltage, version: "v1.4" },
    topic: "default",
  });

  emit("sample", {
    data: { batteryVoltage, batteryLevel },
    topic: "lifecycle",
  });
}
