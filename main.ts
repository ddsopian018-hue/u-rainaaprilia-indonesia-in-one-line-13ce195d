/* Indonesia in One Line: a 4 a.m. dawn on Mount Bromo, fog lifting over a
   valley of volcanoes, then fried rice at a warung where the cook already
   knows your name — one concrete morning, not a postcard slogan.
   (248 characters: a scene you can stand in, taste, and miss.) */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At 4 a.m. on Mount Bromo, the fog lifts and a valley of volcanoes wakes up below your boots \u2014 then breakfast is hot fried rice at a warung where the cook already knows your name. That sunrise happens tomorrow, with or without you \u2014 book the ticket.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outFile}`);
