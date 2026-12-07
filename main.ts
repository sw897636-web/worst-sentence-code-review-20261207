import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This PR touches 38 files to fix one typo, and the typo's still in the commit message.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, {
  encoding: "utf8",
  mode: 0o644,
});
chmodSync(outPath, 0o644);
