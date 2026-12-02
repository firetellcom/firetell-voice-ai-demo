import assert from "node:assert/strict";
import test from "node:test";
import { normalizeVietnamesePhone } from "../src/utils/vnPhone.js";

test("normalizes 09x mobile number", () => {
  const res = normalizeVietnamesePhone("0901 234 567");
  assert.equal(res.valid, true);
  if (res.valid) {
    assert.equal(res.e164, "+84901234567");
    assert.equal(res.national, "0901234567");
    assert.equal(res.formatted, "0901 234 567");
    assert.equal(res.digits, "84901234567");
  }
});

test("normalizes +84 and 84 prefixes", () => {
  const plus84 = normalizeVietnamesePhone("+84 912-345-678");
  assert.equal(plus84.valid, true);
  if (plus84.valid) {
    assert.equal(plus84.e164, "+84912345678");
  }

  const plain84 = normalizeVietnamesePhone("84387654321");
  assert.equal(plain84.valid, true);
  if (plain84.valid) {
    assert.equal(plain84.e164, "+84387654321");
  }
});

test("normalizes 11-digit VN landline number", () => {
  const landline = normalizeVietnamesePhone("028 7300 8888");
  assert.equal(landline.valid, true);
  if (landline.valid) {
    assert.equal(landline.e164, "+842873008888");
    assert.equal(landline.formatted, "028 7300 8888");
  }
});

test("rejects invalid phone numbers", () => {
  assert.equal(normalizeVietnamesePhone("").valid, false);
  assert.equal(normalizeVietnamesePhone("012345").valid, false);
  assert.equal(normalizeVietnamesePhone("+14155550199").valid, false);
  assert.equal(normalizeVietnamesePhone("090123456789").valid, false);
});
