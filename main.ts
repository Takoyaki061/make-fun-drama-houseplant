// Drama Queen Houseplant — make.fun bounty
// u-adzinsyariif-drama-queen-houseplant-8e43dba3
// Writes one dramatic line in the voice of a neglected houseplant to
// /output/entry.txt. The sealed gate requires UTF-8 text of 1-140
// characters, not only white space, so the program enforces the gate
// itself and fails loudly instead of writing an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You watered the succulent. THE SUCCULENT. It stores water for a living, and you still chose it over me.";

// Gate self-check (first local grade confirmed 103 chars + newline = 104
// bytes, valid; enforce it here so a future edit can never silently break it).
const text = LINE.trim();
if (text.length < 1 || text.length > 140 || text.includes("\n")) {
  console.error(`entry violates the 1-140 char gate: ${text.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
