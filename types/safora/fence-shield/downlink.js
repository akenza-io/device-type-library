/**
 * Safora Fence Shield v1.4 — Akenza downlink encoder
 *
 * Input payload (event.payload or event.data):
 *   { requestReport: true }              → FPort 18, empty bytes
 *   { reset: 4660 }                      → FPort 19, [0x12, 0x34]
 *   { params: { <camelCase fields> } }   → FPort 17, TLV-encoded parameter update
 *
 * Parameter names are camelCase. Only include the keys you want to change.
 * firmware_version (ID 100) is read-only and cannot be set via downlink.
 *
 * fence_pulse_ms / fence_early_stop_ms are in ms; the encoder divides by 100
 * before writing to the wire (device expects ms / 100).
 */

// Writable parameter table: name (camelCase) → { id, len }
const WRITABLE_PARAMS = [
  { name: "measureIntervalDs", id: 1, len: 1 },
  { name: "hbDivisor", id: 2, len: 1 },
  { name: "confirmedHbDivisor", id: 3, len: 1 },
  { name: "fenceTrigger", id: 4, len: 2 },
  { name: "fenceUntrigger", id: 5, len: 2 },
  { name: "lowBatTrigger", id: 6, len: 2 },
  { name: "lowBatUntrigger", id: 7, len: 2 },
  { name: "motionEnabled", id: 8, len: 1 },
  { name: "fencePulseMs", id: 9, len: 1 },
  { name: "fenceEarlyStopMs", id: 10, len: 1 },
  { name: "fenceLowCount", id: 11, len: 2 },
  { name: "imuWomThreshold", id: 20, len: 1 },
  { name: "imuWomDuration", id: 24, len: 1 },
  { name: "txPowerDbm", id: 30, len: 1 },
];

function encodeParams(params) {
  const bytes = [];

  for (const param of WRITABLE_PARAMS) {
    if (!(param.name in params)) continue;

    let value = params[param.name];

    if (param.name === "motionEnabled") {
      value = value ? 1 : 0;
    } else if (param.name === "fencePulseMs" || param.name === "fenceEarlyStopMs") {
      value = Math.round(value / 100);
    }

    bytes.push(param.id);
    for (let i = param.len - 1; i >= 0; i--) {
      bytes.push((value >> (8 * i)) & 0xff);
    }
  }

  return bytes;
}

function bytesToHex(bytes) {
  return bytes.map((b) => b.toString(16).padStart(2, "0")).join("");
}

function consume(event) {
  const confirmed = event.confirmed !== undefined ? event.confirmed : false;
  const payload = event.payload || event.data || {};

  // Request parameter report (FPort 18)
  if (payload.requestReport === true) {
    emit("downlink", { payloadHex: "", port: 18, confirmed });
    return;
  }

  // Hard reset (FPort 19) — key must be 0x1234 = 4660
  if (payload.reset !== undefined) {
    if (payload.reset !== 0x1234) {
      emit("log", { error: "Hard reset key must be 4660 (0x1234)" });
      return;
    }
    emit("downlink", { payloadHex: "1234", port: 19, confirmed });
    return;
  }

  // Parameter update (FPort 17)
  if (payload.params !== undefined) {
    const bytes = encodeParams(payload.params);
    emit("downlink", { payloadHex: bytesToHex(bytes), port: 17, confirmed });
    return;
  }

  emit("log", {
    error: "Provide one of: requestReport, reset, or params",
  });
}
