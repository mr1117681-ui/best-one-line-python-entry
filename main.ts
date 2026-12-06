// Best One Line of Python — entry program.
//
// This program writes exactly one line of Python to entry.txt inside
// the harness output directory. The line itself lives below as a single
// string constant; nothing else is written to the output directory.
// The entry is deterministic, uses no network, and reads no clock.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of Python: a self-applying recursive lambda that flattens
// an arbitrarily nested list and prints the flat result. The lambda
// passes itself along as its first argument, so no helper name and no
// second statement are needed; each element is either unwrapped in
// place or recursed into, and the printed result shows the trick
// working on a concrete nested list.
const oneLiner =
  "print((lambda f: f(f, [1, [2, [3, 4], 5], [6, [7]]]))(lambda s, x: [y for i in x for y in s(s, i)] if isinstance(x, list) else [x]))";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// The gate only accepts 1 to 500 characters of non-blank text, so
// refuse loudly here instead of shipping an entry the gate would drop.
if (oneLiner.length < 1 || oneLiner.length > 500 || oneLiner.trim() === "") {
  throw new Error("entry line is outside the 1-500 character gate");
}
writeFileSync(join(outDir, "entry.txt"), oneLiner, "utf8");
