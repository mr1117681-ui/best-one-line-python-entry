# BRIEF — Best One Line of Python

- Slug: u-mfnakmal-best-one-line-of-python-04eb5875
- Prize: $2, 1st place only (winner-takes-all), free entry (fee $0)
- Opens: 2026-12-06T08:14:09Z. Deadline: 2026-12-07T08:10:00Z (15:10 WIB)
- Rounds: 3 blind rounds, 0 judged yet, board hidden. Next round 2026-12-06T16:12:46Z
- Format: program (main.ts, Node 22) writes ONE text file to
  process.env.MAKEFUN_OUTPUT_DIR || "/output" as entry.txt.
  Gate: UTF-8, 1–500 characters, not only whitespace. Only a valid entry
  reaches the judge.
- Judge: AI pairwise (z-ai/glm-5.3-flash), two calls per pair, margin 1–5.
  Criteria in order: (1) one line of Python that is surprising/clever/
  genuinely useful, (2) surprise on first read — a real idea, not a stunt,
  (3) useful or clever beyond novelty — a real job a reader could reuse,
  (4) would run as written — valid syntax, does what it appears to do,
  (5) tight — every character earns its place, legible to a Python reader.
- Final heat: top 500 on dev board go on; 3 Swiss rounds + playoff of top 3.
  Tie-break: playoff games, then smaller text, then earlier receipt.
- Entry idea (prose only): a single Python line that does a real,
  recognisable job with a surprising trick on first read — a compact
  recursive self-applying lambda that flattens an arbitrarily nested list
  and prints the flat result. Concrete nested example, visible output,
  valid syntax, tight. The exact line lives ONLY in main.ts.
- Repo cap: total < 8192 bytes. No network at runtime, deterministic.
- Verify: run from another directory (/tmp), exit 0, byte-identical output;
  validate the Python line with python3 compile + run and check its output.
