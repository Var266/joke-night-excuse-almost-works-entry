import { mkdirSync, writeFileSync } from "node:fs";

// One hurried line a gamer texts the boss to skip work on GTA 6 launch week:
// a broadband engineer window that cannot be missed, or it is three more weeks.
const entryText =
  "sorry boss, broadband engineer 8-12, lines been down since monday, miss him its 3 more weeks";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
