// What You'd Do With Your Last $100 — one line, at most 280 characters.
// The spend is itemised so the three amounts add up to exactly $100:
// a debt repaid, thanks given, and one small pleasure kept for myself.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry: string =
  "$70 to clear my tab at the diner that fed me when I was broke, " +
  "$20 in flowers for the waitress who never wrote it down, " +
  "$10 for pie and coffee — debts you can repay in cash are the cheap ones.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, entry + "\n", "utf8");
}

// Fail loudly rather than submit a line the gate would refuse.
if (entry.length < 1 || entry.length > 280 || entry.trim() === "") {
  throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
}

writeEntry("/output/entry.txt");
writeEntry("./out/entry.txt");
console.log(entry);
console.log(`(${entry.length} characters)`);
