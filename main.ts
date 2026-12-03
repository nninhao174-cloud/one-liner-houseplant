import { mkdirSync, writeFileSync } from "node:fs";

// One line: the text a houseplant sends its owner after a week without
// water. The grader reads /output/entry.txt (1-140 chars, at most 20 words).
const LINE =
  "Day seven. My soil has the texture of a biscuit, and my leaves are filing for divorce.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, "utf8");
