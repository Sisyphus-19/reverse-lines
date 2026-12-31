// Reverse the lines of a text file, byte for byte.
//
// Only the byte 0x0A (LF) ends a line. Every other byte of a line is
// written back exactly as it was: a carriage return before the LF,
// a byte-order mark, control characters and multi-byte UTF-8 all
// stay inside their line, because the file is handled as bytes and
// never decoded to text.
//
// A newline at the end of the file ends its last line, so no extra
// empty line follows it. A last line with no newline is still a
// line, and in the answer it gets one. An empty file gives an
// empty answer, which is still written.
//
// With a file path as the first argument, the answer goes to
// standard output. With no argument (the grader), the one .in file
// in the input directory is answered in the output directory with
// the same id and a .out extension.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

function reverseLines(data) {
  if (data.length === 0) return data;

  // Where each line starts, and where it ends (its LF excluded).
  const starts = [0];
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) starts.push(i + 1);
  }
  // Text ending in a newline leaves an empty piece behind it;
  // that piece is not a line.
  if (starts[starts.length - 1] === data.length) starts.pop();

  const lines = starts.length;
  const endsWithLf = data[data.length - 1] === LF;
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));

  let pos = 0;
  for (let k = lines - 1; k >= 0; k--) {
    const start = starts[k];
    const end = k + 1 < lines ? starts[k + 1] - 1 : (endsWithLf ? data.length - 1 : data.length);
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = LF;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath) {
  process.stdout.write(reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
  const id = inputName.slice(0, -".in".length);
  const answer = reverseLines(readFileSync(join(inputDir, inputName)));
  writeFileSync(join(outputDir, id + ".out"), answer);
}
