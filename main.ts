import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "absolvance (n.): the secret, guilty delight when someone else cancels plans you were dreading.";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Gate failed: entry must be 1-140 characters, got ${entry.length}`);
}
if (entry.trim().length === 0) {
  throw new Error("Gate failed: entry must not be only whitespace");
}
if (new TextDecoder("utf-8", { fatal: true }).decode(new TextEncoder().encode(entry)) !== entry) {
  throw new Error("Gate failed: entry must be valid UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf-8");
console.log(entry);
