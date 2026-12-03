// Wallet mood entry: cash sprouting wings and leaving.
// Exactly one code point, no trailing newline: gate is 1-280 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const mood = "\u{1F4B8}";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", mood, "utf8");
console.log(mood);
console.log([...mood].length);
