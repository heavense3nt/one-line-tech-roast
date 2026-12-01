import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line tech roast: the AI apologises, then repeats the error anyway.
const LINE =
  "ChatGPT apologized for the mistake, then confidently repeated it in bullet points.";

function gate(text: string): void {
  // Count characters as Unicode code points, not UTF-16 code units.
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry length ${chars} is outside 1-160 characters`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is empty or whitespace only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Reject control characters other than the space itself.
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== " ") {
      throw new Error("entry contains a control character");
    }
  }
  // UTF-8 round-trip: reject anything that is not valid UTF-8 text.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    throw new Error("entry is not valid UTF-8");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

gate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
