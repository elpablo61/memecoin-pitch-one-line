// One-Line Memecoin Pitch — writes /output/entry.txt (1-160 chars).
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$MEETING: the memecoin that could have been an email — 47 minutes, zero decisions, up 312% since your boss bought in at 9:04 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${ENTRY.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
if (existsSync("entry.png")) {
  copyFileSync("entry.png", join(outDir, "entry.png"));
}
console.log(`entry.txt written (${ENTRY.length} chars)`);
