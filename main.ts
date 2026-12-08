import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "He asks me to transcribe what he said in the meeting, then edits my perfect transcript into what he wishes he had said.";

function fail(reason: string): never {
  console.error(`entry invalid: ${reason}`);
  process.exit(1);
}

const trimmed = line.trim();
if (trimmed.length === 0) {
  fail("line is empty or only whitespace");
}
const chars = [...trimmed].length;
if (chars < 1 || chars > 280) {
  fail(`line is ${chars} characters, must be 1-280`);
}
const terminators = (trimmed.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !/[.!?]$/.test(trimmed)) {
  fail("line must be exactly one sentence ending in a terminator");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed, "utf8");
console.log(trimmed);
console.log(`wrote ${chars} characters to /output/entry.txt`);
