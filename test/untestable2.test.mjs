import { describe, test } from "vitest";
import { expect } from "chai";
import { diceRoll, scoreHand, diceHandValue } from "../src/untestable2.mjs";

function sequence(...values) {
  let i = 0;
  return () => values[i++];
}

function randomFor(die) {
  return (die - 1) / 6;
}

describe("Testable random: a dice game", () => {
  describe("diceRoll", () => {
    test("lowest random value rolls 1", () => {
      expect(diceRoll(() => 0)).to.equal(1);
    });

    test("highest random value rolls 6", () => {
      expect(diceRoll(() => 0.9999)).to.equal(6);
    });


    test("each die face maps to its own random range", () => {
      for (let die = 1; die <= 6; die++) {
        expect(diceRoll(() => randomFor(die))).to.equal(die);
      }
    });

    test("with the real Math.random, always rolls 1-6", () => {
      for (let i = 0; i < 1000; i++) {
        const roll = diceRoll();
        expect(Number.isInteger(roll)).to.equal(true);
        expect(roll).to.be.within(1, 6);
      }
    });
  });

  describe("scoreHand", () => {
    test("a pair scores 100 plus the die value", () => {
      for (let die = 1; die <= 6; die++) {
        expect(scoreHand(die, die)).to.equal(100 + die);
      }
    });

    test("without a pair, the score is the high die", () => {
      expect(scoreHand(1, 2)).to.equal(2);
      expect(scoreHand(5, 3)).to.equal(5);
      expect(scoreHand(4, 6)).to.equal(6);
    });

    test("the order of the dice does not matter", () => {
      for (let a = 1; a <= 6; a++) {
        for (let b = 1; b <= 6; b++) {
          expect(scoreHand(a, b)).to.equal(scoreHand(b, a));
        }
      }
    });

    test("any pair beats any non-pair", () => {
      expect(scoreHand(1, 1)).to.be.greaterThan(scoreHand(5, 6));
    });
  });

  describe("diceHandValue", () => {
    test("rolls two dice and scores a pair", () => {
      const random = sequence(randomFor(3), randomFor(3));
      expect(diceHandValue(random)).to.equal(103);
    });

    test("rolls two dice and scores the high die", () => {
      const random = sequence(randomFor(2), randomFor(5));
      expect(diceHandValue(random)).to.equal(5);
    });

    test("uses both dice, in either order", () => {
      expect(diceHandValue(sequence(randomFor(6), randomFor(1)))).to.equal(6);
      expect(diceHandValue(sequence(randomFor(1), randomFor(6)))).to.equal(6);
    });

    test("works with the real Math.random", () => {
      for (let i = 0; i < 1000; i++) {
        const value = diceHandValue();
        const isHighDie = value >= 2 && value <= 6;
        const isPair = value >= 101 && value <= 106;
        expect(isHighDie || isPair).to.equal(true);
      }
    });
  });
});


