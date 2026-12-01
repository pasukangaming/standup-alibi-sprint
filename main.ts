// Standup Alibi Sprint — a make.fun bounty entry.
// Writes one killer one-line excuse for missing the morning standup
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke works in one breath: a mundane snooze request, a smart
// speaker mishearing it as a blender order, and the payoff — the whole
// meeting spent scraping smoothie off the ceiling.
const EXCUSE =
  "Missed standup because I told my smart speaker to snooze and it heard 'start the blender', so I spent the whole meeting scraping smoothie off the ceiling.";

// Pre-write guard: enforce the kit's gate before anything hits disk.
// The sealed scorer requires UTF-8 text of 1 to 180 characters, not
// only whitespace, in a single line — so refuse anything else loudly.
function guard(line: string): void {
  if (line.length === 0) throw new Error("excuse is empty");
  if (line.trim().length === 0) throw new Error("excuse is only whitespace");
  if (line.length > 180) {
    throw new Error(`excuse is ${line.length} chars, over the 180-char gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not start or end with whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
guard(EXCUSE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`wrote ${EXCUSE.length}-char excuse to ${join(outDir, "entry.txt")}`);
