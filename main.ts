// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry sentence deterministically to /output/entry.txt.
// No network, no randomness, no clock: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I clicked the wrong Zoom link and gave my whole standup update to a dental office in Ohio, and the receptionist said it sounded like I'm on track.";

const OUTPUT_PATH = "/output/entry.txt";

// The sealed scorer requires UTF-8, 1-180 characters, non-whitespace.
// Fail loudly instead of writing an entry that would be rejected.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} is outside 1-180 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("entry must be ASCII");
    }
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
