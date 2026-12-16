import { assert } from "chai";
import rewire from "rewire";
import { init, loadSchema, expectEmits, validateSchema } from "test-utils";

import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe("Safora Fence Shield Uplink", () => {
  let defaultSchema = null;
  let lifecycleSchema = null;
  let motionSchema = null;
  let parameterSchema = null;
  let consume = null;

  before(() => {
    const script = rewire(`${__dirname}/uplink.js`);
    consume = init(script);
  });

  before((done) => {
    loadSchema(`${__dirname}/default.schema.json`).then((s) => {
      defaultSchema = s;
      done();
    });
  });

  before((done) => {
    loadSchema(`${__dirname}/lifecycle.schema.json`).then((s) => {
      lifecycleSchema = s;
      done();
    });
  });

  before((done) => {
    loadSchema(`${__dirname}/motion.schema.json`).then((s) => {
      motionSchema = s;
      done();
    });
  });

  before((done) => {
    loadSchema(`${__dirname}/parameter.schema.json`).then((s) => {
      parameterSchema = s;
      done();
    });
  });

  describe("consume()", () => {
    // --- Telemetry helpers ---
    // Packing: fence[11:0] | battery[11:0]
    // byte0 = fence >> 4; byte1 = (fence & 0xF) << 4 | battery >> 8; byte2 = battery & 0xFF
    // Fence on wire is ADC mV; codec multiplies by 4.469 → volts.
    //
    // SoC computed from updated LiFePO4 curve.
    // For battery values 3262–3319 mV the interpolation spans soc 37.6–98.7.

    it("should decode a heartbeat_high telemetry payload (port 11)", () => {
      // hex 3EFCE4 → fenceRaw=1007, voltage=4500 V; batteryRaw=3300 mV, SoC=78 %
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "default");
        assert.equal(value.data.type, "heartbeat_high");
        assert.equal(value.data.voltage, 4500);
        assert.equal(value.data.version, "v1.4");
        validateSchema(value.data, defaultSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.batteryVoltage, 3.3);
        assert.equal(value.data.batteryLevel, 78);
        validateSchema(value.data, lifecycleSchema, { throwError: true });
      });

      consume({ data: { port: 11, payloadHex: "3EFCE4" } });
    });

    it("should decode a heartbeat_low telemetry payload (port 12)", () => {
      // hex 0B3CD0 → fenceRaw=179, voltage=800 V; batteryRaw=3280 mV, SoC=57 %
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "default");
        assert.equal(value.data.type, "heartbeat_low");
        assert.equal(value.data.voltage, 800);
        assert.equal(value.data.version, "v1.4");
        validateSchema(value.data, defaultSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.batteryVoltage, 3.28);
        assert.equal(value.data.batteryLevel, 57);
        validateSchema(value.data, lifecycleSchema, { throwError: true });
      });

      consume({ data: { port: 12, payloadHex: "0B3CD0" } });
    });

    it("should decode a fence_high alert payload (port 13)", () => {
      // hex 48CCEE → fenceRaw=1164, voltage=5202 V; batteryRaw=3310 mV, SoC=89 %
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "default");
        assert.equal(value.data.type, "fence_high");
        assert.equal(value.data.voltage, 5202);
        assert.equal(value.data.version, "v1.4");
        validateSchema(value.data, defaultSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.batteryVoltage, 3.31);
        assert.equal(value.data.batteryLevel, 89);
        validateSchema(value.data, lifecycleSchema, { throwError: true });
      });

      consume({ data: { port: 13, payloadHex: "48CCEE" } });
    });

    it("should decode a fence_low alert payload (port 14)", () => {
      // hex 059CDA → fenceRaw=89, voltage=398 V; batteryRaw=3290 mV, SoC=68 %
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "default");
        assert.equal(value.data.type, "fence_low");
        assert.equal(value.data.voltage, 398);
        assert.equal(value.data.version, "v1.4");
        validateSchema(value.data, defaultSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.batteryVoltage, 3.29);
        assert.equal(value.data.batteryLevel, 68);
        validateSchema(value.data, lifecycleSchema, { throwError: true });
      });

      consume({ data: { port: 14, payloadHex: "059CDA" } });
    });

    it("should decode a motion / tamper alert (port 15)", () => {
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "motion");
        assert.equal(value.data.type, "motion");
        assert.equal(value.data.version, "v1.4");
        validateSchema(value.data, motionSchema, { throwError: true });
      });

      consume({ data: { port: 15, payloadHex: "000000" } });
    });

    it("should decode a parameter report (port 16) with factory defaults", () => {
      // Full 15-parameter factory-default dump including v1.4 fields.
      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "parameter");
        assert.equal(value.data.type, "parameter_report");
        assert.equal(value.data.measureIntervalDs, 6);
        assert.equal(value.data.hbDivisor, 60);
        assert.equal(value.data.confirmedHbDivisor, 6);
        assert.equal(value.data.fenceTrigger, 1500);
        assert.equal(value.data.fenceUntrigger, 2500);
        assert.equal(value.data.lowBatTrigger, 3150);
        assert.equal(value.data.lowBatUntrigger, 3250);
        assert.equal(value.data.motionEnabled, false);
        assert.equal(value.data.fencePulseMs, 4000);
        assert.equal(value.data.fenceEarlyStopMs, 1500);
        assert.equal(value.data.fenceLowCount, 200);
        assert.equal(value.data.imuWomThreshold, 90);
        assert.equal(value.data.imuWomDuration, 4);
        assert.equal(value.data.txPowerDbm, 11);
        assert.equal(value.data.firmwareVersion, "V1.4.0");
        validateSchema(value.data, parameterSchema, { throwError: true });
      });

      consume({
        data: {
          port: 16,
          payloadHex:
            "0106023C03060405DC0509C4060C4E070CB2080009280A0F0B00C8145A18041E0B64010400",
        },
      });
    });

    it("should emit nothing for an empty payload", () => {
      consume({ data: { port: 11, payloadHex: "" } });
    });

    it("should emit nothing for an unknown port", () => {
      consume({ data: { port: 99, payloadHex: "3EFCE4" } });
    });

    it("should emit nothing for a telemetry payload with wrong byte count", () => {
      consume({ data: { port: 11, payloadHex: "3EFC" } });
    });
  });
});
