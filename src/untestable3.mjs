/*  Before Refactor --- 
import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";
export async function parsePeopleCsv(filePath) {
  const csvData = await readFile(filePath, { encoding: "utf8" });
  const records = parse(csvData, {
    skip_empty_lines: true,
    trim: true,
  });
  return records.map(([firstName, lastName, age, gender]) => {
    const person = {
      firstName,
      lastName,
      gender: gender.charAt(0).toLowerCase(),
    };
    if (age !== "") {
      person.age = parseInt(age);
    }
    return person;
  });
}
*/ 
// After ---- 
// - It read a file from disk itself. Tests would need real files on disk
//   (slow, shared state, cleanup, paths that depend on the working directory).
// - Reading the file (I/O) and parsing the CSV (logic) were mixed in one
//   function, so the parsing could not be tested without a file.
//

import { readFile } from "node:fs/promises";
import { parse } from "csv-parse/sync";

export function parsePeopleCsvText(csvData) {
  const records = parse(csvData, {
    skip_empty_lines: true,
    trim: true,
  });
  return records.map(([firstName, lastName, age, gender]) => {
    const person = {
      firstName,
      lastName,
      gender: gender.charAt(0).toLowerCase(),
    };
    if (age !== "") {
      person.age = parseInt(age);
    }
    return person;
  });
}
export async function parsePeopleCsv(filePath) {
  const csvData = await readFile(filePath, { encoding: "utf8" });
  return parsePeopleCsvText(csvData);
}






