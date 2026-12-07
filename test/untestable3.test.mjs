import { describe, test } from "vitest";
import { expect } from "chai";
import { parsePeopleCsvText } from "../src/untestable3.mjs";

// example input:
// Loid,Forger,,Male
// Anya,Forger,6,Female
// Yor,Forger,27,Female

describe("Testable files: CSV parsing", () => {
  test("empty input gives no people", () => {
    expect(parsePeopleCsvText("")).to.deep.equal([]);
  });

  test("parses one person with all fields", () => {
    expect(parsePeopleCsvText("Anya,Forger,6,Female")).to.deep.equal([
      { firstName: "Anya", lastName: "Forger", age: 6, gender: "f" },
    ]);
  });

  test("parses several people, one per line", () => {
    const csv = ["Loid,Forger,,Male", "Anya,Forger,6,Female", "keti,ruru,1,female"].join("\n");

    expect(parsePeopleCsvText(csv)).to.deep.equal([
      { firstName: "Loid", lastName: "Forger", gender: "m" },
      { firstName: "Anya", lastName: "Forger", age: 6, gender: "f" },
      { firstName: "keti", lastName: "ruru", age: 1, gender: "f" },
    ]);
  });

  test("a missing age leaves out the age property", () => {
    const [person] = parsePeopleCsvText("Loid,Forger,,Male");

    expect(person).to.not.have.property("age");
  });

  test("age is parsed as a number", () => {
    const [person] = parsePeopleCsvText("keti,ruru, 1,Female");

    expect(person.age).to.equal(1);
    expect(person.age).to.be.a("number");
  });

  test("an age of zero is kept, not treated as missing", () => {
    const [person] = parsePeopleCsvText("Baby,Forger,0,Female");

    expect(person.age).to.equal(0);
  });

  test("gender is reduced to its first letter, lowercase", () => {
    const csv = ["A,X,1,Male", "B,X,1,FEMALE", "C,X,1,f", "D,X,1,Other"].join("\n");

    expect(parsePeopleCsvText(csv).map((p) => p.gender)).to.deep.equal(["m", "f", "f", "o"]);
  });

  test("trims whitespace around fields", () => {
    expect(parsePeopleCsvText("  Anya , Forger , 6 , Female ")).to.deep.equal([
      { firstName: "Anya", lastName: "Forger", age: 6, gender: "f" },
    ]);
  });

  test("skips empty lines", () => {
    const csv = "\nLoid,Forger,,Male\n\n\nAnya,Forger,6,Female\n\n\nketi,ruru,1,female\n\n\n , , , \n\n";

    expect(parsePeopleCsvText(csv)).to.have.length(4);
  });

  test("handles Windows line endings", () => {
    const csv = "Loid,Forger,,Male\r\nAnya,Forger,6,Female\r\n";

    expect(parsePeopleCsvText(csv).map((p) => p.firstName)).to.deep.equal(["Loid", "Anya"]);
  });

  test("handles quoted fields containing commas", () => {
    const [person] = parsePeopleCsvText('"Forger, Jr.",Anya,6,Female');

    expect(person.firstName).to.equal("Forger, Jr.");
  });
});