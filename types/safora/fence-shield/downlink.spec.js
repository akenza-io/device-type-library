import { assert } from "chai";
import rewire from "rewire";
import { init, expectEmits } from "test-utils";

import { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe("Safora Fence Shield Downlink", () => {
  let consume = null;

  before(() => {
    const script = rewire(`${__dirname}/downlink.js`);
    consume = init(script);
  });

  function expectDownlink(payloadHex, port) {
    expectEmits((type, value) => {
      assert.equal(type, "downlink");
      assert.equal(value.payloadHex, payloadHex);
      assert.equal(value.port, port);
      assert.equal(value.confirmed, false);
    });
  }

  function expectLog() {
    expectEmits((type, value) => {
      assert.equal(type, "log");
      assert.isString(value.error);
    });
  }

  describe("consume()", () => {
    it("should encode a request parameter report (FPort 18)", () => {
      expectDownlink("", 18);
      consume({ payload: { requestReport: true } });
    });

    it("should encode a hard reset with correct key (FPort 19)", () => {
      expectDownlink("1234", 19);
      consume({ payload: { reset: 0x1234 } });
    });

    it("should reject a hard reset with wrong key", () => {
      expectLog();
      consume({ payload: { reset: 0xdead } });
    });

    it("should encode a single parameter update — fencePulseMs (FPort 17)", () => {
      // fencePulseMs=4000 → ID 9, wire value = 4000/100 = 40 = 0x28 → "0928"
      expectDownlink("0928", 17);
      consume({ payload: { params: { fencePulseMs: 4000 } } });
    });

    it("should encode a single parameter update — motionEnabled true (FPort 17)", () => {
      // motionEnabled=true → ID 8, wire value = 1 → "0801"
      expectDownlink("0801", 17);
      consume({ payload: { params: { motionEnabled: true } } });
    });

    it("should encode a single parameter update — motionEnabled false (FPort 17)", () => {
      // motionEnabled=false → ID 8, wire value = 0 → "0800"
      expectDownlink("0800", 17);
      consume({ payload: { params: { motionEnabled: false } } });
    });

    it("should encode a multi-byte parameter — fenceTrigger (FPort 17)", () => {
      // fenceTrigger=1500 → ID 4, len 2, 1500=0x05DC → "0405dc"
      expectDownlink("0405dc", 17);
      consume({ payload: { params: { fenceTrigger: 1500 } } });
    });

    it("should encode multiple parameters in ID order (FPort 17)", () => {
      // measureIntervalDs=12 → ID 1, 0x0C → "010c"
      // motionEnabled=false → ID 8, 0x00 → "0800"
      // combined → "010c0800"
      expectDownlink("010c0800", 17);
      consume({ payload: { params: { measureIntervalDs: 12, motionEnabled: false } } });
    });

    it("should encode an empty params object as an empty payload (FPort 17)", () => {
      expectDownlink("", 17);
      consume({ payload: { params: {} } });
    });

    it("should use confirmed flag from event", () => {
      expectEmits((type, value) => {
        assert.equal(type, "downlink");
        assert.equal(value.confirmed, true);
        assert.equal(value.port, 18);
      });
      consume({ confirmed: true, payload: { requestReport: true } });
    });

    it("should emit a log error when no valid action is provided", () => {
      expectLog();
      consume({ payload: {} });
    });

    it("should read payload from event.data if event.payload is absent", () => {
      expectDownlink("", 18);
      consume({ data: { requestReport: true } });
    });
  });
});
