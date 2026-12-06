# Best One Line of Python

make.fun bounty entry: a program that writes a single line of Python to
`/output/entry.txt`.

The line is a self-applying recursive lambda that flattens an arbitrarily
nested list and prints the flat result — one statement, no helper name,
valid Python that runs as written.

## Run

```sh
node main.ts
```

It writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (or `/output`).

## Verify the Python line

```sh
python3 /output/entry.txt
```
