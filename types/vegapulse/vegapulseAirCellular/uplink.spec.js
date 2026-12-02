import { assert } from "chai";
import rewire from "rewire";
import { init, loadSchema, expectEmits, validateSchema } from "test-utils";

import { dirname } from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe("Vegapulse Air NB-IoT", () => {
  let defaultSchema = null;
  let lifecycleSchema = null;
  let gpsSchema = null;
  let systemSchema = null;
  let consume = null;
  before((done) => {
    const script = rewire(`${__dirname}/uplink.js`);
    consume = init(script);
    Promise.all([
      loadSchema(`${__dirname}/default.schema.json`),
      loadSchema(`${__dirname}/lifecycle.schema.json`),
      loadSchema(`${__dirname}/gps.schema.json`),
      loadSchema(`${__dirname}/system.schema.json`),
    ]).then(([parsedDefault, parsedLifecycle, parsedGps, parsedSystem]) => {
      defaultSchema = parsedDefault;
      lifecycleSchema = parsedLifecycle;
      gpsSchema = parsedGps;
      systemSchema = parsedSystem;
      done();
    });
  });

  describe("consume()", () => {
    it("should decode the Vegapulse Air payload", () => {
      const data = {
        data: {
          port: 1,
          payloadHex:
            "0600412d3a20ffffffffffffffff014f0a43ad41032bdc00630000000000f6b2",
        },
      };

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.isNotNull(value);
        assert.typeOf(value.data, "object");

        assert.equal(value.topic, "default");
        assert.equal(value.data.distance, 8.19820785522461);
        assert.equal(value.data.orientation, -78);
        assert.equal(value.data.temperature, 24.6);

        validateSchema(value.data, defaultSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.isNotNull(value);
        assert.typeOf(value.data, "object");

        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.radio, 58);
        assert.equal(value.data.namurStatus, "GOOD");
        assert.equal(value.data.changeCounter, 65);
        assert.equal(value.data.batteryLevel, 99);

        validateSchema(value.data, lifecycleSchema, { throwError: true });
      });

      consume(data);
    });

    it("should decode the Vegapulse Air payload with GPS position", () => {
      // Same payload as above with latitude 47.37 and longitude 8.54 as float
      const data = {
        data: {
          port: 1,
          payloadHex:
            "0600412d3a20423d7ae14108a3d7014f0a43ad41032bdc00630000000000f6b2",
        },
      };

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "gps");
        assert.equal(value.data.latitude, 47.369998931884766);
        assert.equal(value.data.longitude, 8.539999961853027);

        validateSchema(value.data, gpsSchema, { throwError: true });
      });

      expectEmits((type, value) => {
        assert.equal(value.topic, "default");
        assert.equal(value.data.distance, 8.19820785522461);
      });

      expectEmits((type, value) => {
        assert.equal(value.topic, "lifecycle");
        assert.equal(value.data.batteryLevel, 99);
      });

      consume(data);
    });

    it("should decode the Vegapulse Air system payload", () => {
      const data = {
        data: {
          port: 1,
          payloadHex:
            "0800002780000000620000278000fe002cf80f000f322e322e3100000000000000000000000000000004d9782c628b8011545645474150554c5320416972203431000000005465737453656e736f72416b656e7a610000000000000042c80000",
        },
      };

      expectEmits((type, value) => {
        assert.equal(type, "sample");
        assert.equal(value.topic, "system");

        assert.equal(value.data.dtmId, "00002780");
        assert.equal(value.data.manufacturerId, "00000062");
        assert.equal(value.data.deviceActivated, false);
        assert.deepEqual(value.data.activeWeekdays, {
          sunday: true,
          saturday: true,
          friday: true,
          thursday: true,
          wednesday: true,
          tuesday: true,
          monday: true,
        });
        assert.equal(value.data.startTime, '00:00');
        assert.equal(value.data.endTime, "23:59");
        assert.equal(value.data.sampleInterval, 15);
        assert.equal(value.data.sendInterval, 15);
        assert.equal(value.data.softwareVersion, "2.2.1");
        assert.equal(value.data.simId, "0004d9782c628b801154");
        assert.equal(value.data.deviceName, "VEGAPULS Air 41");
        assert.equal(value.data.deviceTag, "TestSensorAkenza");
        assert.equal(value.data.scaleMin, 0);
        assert.equal(value.data.scaleMax, 1120403456);

        validateSchema(value.data, systemSchema, { throwError: true });
      });

      consume(data);
    });
  });
});
