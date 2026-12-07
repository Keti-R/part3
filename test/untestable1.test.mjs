import { describe, test } from "vitest";
import { expect } from "chai";
import { daysUntilChristmas } from "../src/untestable1.mjs";

describe("Untestable 1: days until Christmas", () => {
  test("returns a number when called without arguments", () => {
    expect(daysUntilChristmas()).to.be.a("number");
  });

  test("counts days from early December", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 3))).to.equal(22);
  });

  test("is 1 on Christmas Eve", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 24))).to.equal(1);
  });

  test("is 0 on Christmas Day", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 25))).to.equal(0);
  });
  
  test("is 2 on christmas Day", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 23))).to.equal(2);
  });
  
  test("is still 5 on Christmas Day at 5am", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 20, 5, 0, 0))).to.equal(5);
  });
  
  test(" Untill christmas day", () => {
    expect(daysUntilChristmas(new Date(2027, 0, 0, 0, 0, 0))).to.equal(359);
  })

  test("is still 0 late on Christmas Day", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 25, 23, 59, 59))).to.equal(0);
  });

  test("ignores time of day", () => {
    const morning = daysUntilChristmas(new Date(2026, 11, 3, 0, 0, 1));
    const night = daysUntilChristmas(new Date(2026, 11, 3, 23, 59, 59));
    expect(morning).to.equal(22);
    expect(night).to.equal(22);
  });

  test("counts to next year's Christmas the day after", () => {
    expect(daysUntilChristmas(new Date(2026, 11, 26))).to.equal(364);
  });

  test("counts across the new year", () => {
    expect(daysUntilChristmas(new Date(2027, 0, 1))).to.equal(358);
  });

  test("handles a leap year", () => {
    expect(daysUntilChristmas(new Date(2028, 0, 1))).to.equal(359);
  });
});
