# Reverse Lines — First to Pass

A Node 22 program that writes the lines of a text file in reverse
order, byte for byte, built for the make.fun bounty
"First to pass: reverse the lines of a file".

Only the byte 0x0A (LF) ends a line. The file is handled as bytes
and never decoded to text, so a carriage return before the LF, a
byte-order mark, control characters (NUL included) and multi-byte
UTF-8 all stay inside their line exactly as they were. A newline
at the end of the file ends its last line and no extra empty line
follows it; a last line with no newline still gets one in the
answer; an empty file gives an empty answer.

Run it with a file path to write the answer to standard output:

    node main.ts input.txt

With no argument it reads the one `.in` file in
`MAKEFUN_INPUT_DIR` (default `/input`) and writes the answer to
`MAKEFUN_OUTPUT_DIR` (default `/output`) with the same id and a
`.out` extension, as the grader hands it over.

## How it works, and why it is fast

One pass records where every line starts, then the lines are
copied into a single preallocated output buffer back to front,
each followed by its LF. Three choices keep the million-line
case quick without changing the byte semantics:

- Line starts are found with `Buffer.indexOf(0x0A)` — a native
  search — instead of scanning every byte in JavaScript.
- The starts are stored in a growing `Uint32Array` rather than a
  plain JS array, so a million line offsets stay compact and
  cheap to read back in reverse.
- Short lines (under 32 bytes, which is most of them) are copied
  byte by byte; only long lines pay for a `Buffer.copy` call.

Measured locally on the largest public example (1,000,000 lines,
10,000,000 bytes): the reversal itself takes about 90 ms in
process, and the whole `node main.ts` run, startup included,
about 350–400 ms. All 16 public examples pass byte for byte,
and the corner cases — empty file, lone LF, blank lines, CRLF,
BOM, NUL bytes, non-ASCII text, missing trailing newline — are
covered by hand-checked tests.

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Sisyphus-19/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Sisyphus-19/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
