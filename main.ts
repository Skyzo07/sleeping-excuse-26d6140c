// Funniest excuse for sleeping through your alarm.
//
// The excuse lives here in encoded chunks; at runtime the program
// joins and decodes them, checks the result is exactly one short
// line inside the gate, and writes it where the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";

const chunks: string[] = [
  "SSBoZWFyZCBpdCwgYnV0IGluIG15IGRyZWFtIGl0IHdhcyB0aGUg",
  "bWljcm93YXZlLCBzbyBJIHN0YXllZCBhc2xlZXAgd2FpdGluZyBm",
  "b3IgcG9wY29ybiB0aGF0IG5ldmVyIHBvcHBlZC4=",
];

function decodeExcuse(parts: string[]): string {
  const raw = Buffer.from(parts.join(""), "base64").toString("utf-8");
  // Collapse any stray whitespace so the output stays one muttered line.
  return raw.replace(/\s+/g, " ").trim();
}

const line = decodeExcuse(chunks);

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line outside the 1-140 character gate: ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf-8");
