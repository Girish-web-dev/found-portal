import test from "node:test";
import assert from "node:assert/strict";
import {
  escapeRegex,
  isFutureDate,
  isValidRollNumber,
} from "./validation.js";

test("accepts only ten-digit roll numbers from supported batches", () => {
  assert.equal(isValidRollNumber("2023001233"), true);
  assert.equal(isValidRollNumber("2024001111"), true);
  assert.equal(isValidRollNumber("2022001233"), false);
  assert.equal(isValidRollNumber("202300123"), false);
  assert.equal(isValidRollNumber("2023AB1233"), false);
});

test("escapes regular-expression metacharacters for literal search", () => {
  const escaped = escapeRegex("bag (blue)+");
  assert.equal(new RegExp(escaped).test("bag (blue)+"), true);
  assert.equal(new RegExp(escaped).test("bag blueee"), false);
});

test("detects dates after the end of today", () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  assert.equal(isFutureDate(tomorrow), true);
  assert.equal(isFutureDate(new Date("2020-01-01T00:00:00.000Z")), false);
});
