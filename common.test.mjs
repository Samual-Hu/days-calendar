import assert from "node:assert/strict";
import test from "node:test";
import { getCommemorativeDate } from "./common.mjs";

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

test("calculates Ada Lovelace Day correctly in different years", () => {
  const adaLovelaceDay = {
    monthName: "October",
    dayName: "Tuesday",
    occurrence: "second",
  };

  assert.equal(
    formatDate(getCommemorativeDate(2024, adaLovelaceDay)),
    "2024-10-08",
  );

  assert.equal(
    formatDate(getCommemorativeDate(2020, adaLovelaceDay)),
    "2020-10-13",
  );
});

test("calculates the last Friday in a month", () => {
  const worldLemurDay = {
    monthName: "October",
    dayName: "Friday",
    occurrence: "last",
  };

  assert.equal(
    formatDate(getCommemorativeDate(2024, worldLemurDay)),
    "2024-10-25",
  );
});

test("calculates International Binturong Day", () => {
  const binturongDay = {
    monthName: "May",
    dayName: "Saturday",
    occurrence: "second",
  };

  assert.equal(
    formatDate(getCommemorativeDate(2030, binturongDay)),
    "2030-05-11",
  );
});
