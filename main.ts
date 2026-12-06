// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry.
// The program writes a single line to /output/entry.txt: the resignation
// letter of an alarm clock that has finally had enough of being snoozed.
// The humour is meant to come from how seriously the clock takes its job:
// a formal resignation, a real grievance, a last day and a handover note,
// all in one line of at most 199 characters.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The letter itself, in the clock's own voice.
// - grievance: the owner now sets the alarm an hour early just to snooze
//   through it, so the clock rings for an hour for a job that starts at 7.
// - last day: today, effective with this letter.
// - handover: the phone takes over mornings — and it rings softer.
// - parting sting: the owner will miss the clock, stated as a plain fact,
//   not a joke; the humour is the clock's deadpan accounting of its work.
const LETTER =
  "I hereby resign. You now set me for 5:30 to snooze until 6:30, so I ring an hour for a job that starts at seven. " +
  "My last day is today; the phone takes over. " +
  "It rings softer. You will miss me.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Re-read the file we just wrote and hold it against the competition gate:
// UTF-8 text, 1 to 199 characters, not only white space, exactly one line.
// Also sanity-check the letter still reads as a resignation: it must carry
// a grievance, a last day and a handover, or we refuse to leave it on disk.
// (v2's grievance is the pre-snoozed 5:30 alarm; its handover names the
// phone, which rings softer — the sting is the clock's plain accounting.)
function verifyAlarmResignation(path: string): void {
  const raw = readFileSync(path);
  const text = new TextDecoder("utf-8", { fatal: true }).decode(raw);
  const line = text.replace(/\n$/, "");
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`entry must be 1-199 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  const lower = line.toLowerCase();
  for (const needle of ["resign", "last day", "takes over"]) {
    if (!lower.includes(needle)) {
      throw new Error(`letter lost a resignation element: ${needle}`);
    }
  }
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, LETTER + "\n", "utf8");
  verifyAlarmResignation(path);
  console.error(`entry.txt written and verified: ${[...LETTER].length} characters`);
}

main();
