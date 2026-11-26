import { writeFileSync, mkdirSync } from "node:fs";

const entry = "sorry boss, broadband engineer 8-12, lines been down since monday, miss him its 3 more weeks";

// Gate validation: entry must be 1-140 characters and at most 20 words.
const wordCount = entry.trim().split(/\s+/).filter(Boolean).length;
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry length ${entry.length} out of range 1-140`);
}
if (wordCount > 20) {
  throw new Error(`Entry word count ${wordCount} exceeds 20`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
