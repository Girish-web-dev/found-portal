import test from "node:test";
import assert from "node:assert/strict";
import { calculateMatchScore } from "./matchingService.js";

const lostReport = {
  title: "Blue water bottle",
  description: "Metal bottle with a small star sticker",
  category: "Accessories",
  location: "Library",
  locationDetail: "Second floor reading area",
  date: new Date("2026-04-10T12:00:00.000Z"),
};

test("gives the strongest score to an equivalent report", () => {
  const foundReport = { ...lostReport };
  assert.equal(calculateMatchScore(lostReport, foundReport), 100);
});

test("rewards category, nearby date, and related location signals", () => {
  const candidate = {
    title: "Bottle found",
    description: "Metal bottle with star sticker",
    category: "Accessories",
    location: "Library",
    locationDetail: "Reading area",
    date: new Date("2026-04-11T12:00:00.000Z"),
  };

  assert.ok(calculateMatchScore(lostReport, candidate) >= 60);
});

test("returns a lower score when the category and details differ", () => {
  const candidate = {
    title: "Chemistry textbook",
    description: "Green cover with notes",
    category: "Books",
    location: "Parking Area",
    locationDetail: "Bike stand",
    date: new Date("2026-01-01T12:00:00.000Z"),
  };

  assert.ok(calculateMatchScore(lostReport, candidate) < 25);
});
