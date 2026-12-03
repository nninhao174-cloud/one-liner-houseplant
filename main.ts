import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(
  `${out}/entry.txt`,
  "Day seven. My soil has the texture of a biscuit, and my leaves are filing for divorce.",
  "utf8",
);
