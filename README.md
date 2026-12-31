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

All 16 public examples pass byte for byte, including the
1,000,000-line largest example.

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Sisyphus-19/reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/Sisyphus-19/reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
