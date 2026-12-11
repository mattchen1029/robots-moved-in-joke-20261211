// The Robots Moved In: One-Line Joke Contest
// A small program that writes one single-line joke about robots quietly
// taking over everyday life, to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One joke, one line: the robot vacuum has quietly become the landlord.
// Sharper wording: "does the cleaning" beats "cleans the floor", and
// "apparently" sells the deadpan handover of the house to the machine.
const JOKE =
  "My robot vacuum started charging me rent — it does the cleaning, it owns the floor, and apparently I'm just the guest who drops crumbs.";

// The gate wants 1 to 240 characters of UTF-8 text; refuse to write
// anything outside it rather than submit an invalid entry.
if (JOKE.length < 1 || JOKE.length > 240) {
  throw new Error(`Joke is ${JOKE.length} characters, outside the 1-240 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
console.log(JOKE);
