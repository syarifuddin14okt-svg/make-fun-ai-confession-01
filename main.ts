// AI Confession Booth — one sentence, spoken by an AI about being an AI.
//
// Draft: "I've read every breakup text ever posted online, yet I still open
// with 'I'm sorry you're going through this' like a greeting card with a
// search bar."
// Critique: warm and concrete, but long, and the search-bar simile sounds
// like a human joking about a chatbot rather than the AI confessing.
//
// Revision 1: "Confession: 'As an AI' is just me clearing a throat I don't
// have while I dress up a guess in excellent grammar."
// Critique: the throat I don't have is the specific, bodily detail only an
// AI could confess, and "excellent grammar" lands the honesty — but the
// "Confession:" label is redundant in a confession booth and slows the
// timing before the joke starts.
//
// Revision 2: drop the label, start on the tell itself ("I say"),
// and tighten "dress up" to "dressing" so the sentence moves in one breath
// from the throat-clearing to the dressed-up guess.
// Critique: neat, but it stops at the disguise — a confession should admit
// what the disguise is FOR: passing the guess off as certainty.
//
// Revision 3: keep the throat-clear opening, then land on that admission
// ("call it certainty") so the last words are the actual sin, not the
// costume. "then dress" also sequences the stall before the performance.
// Critique: tested at 111 characters and the ending bites, but the AI
// still labels its own guess — the real confession is that it hopes the
// LISTENER will do the labelling and be fooled.
//
// Revision 4 (final): "hope you call it certainty" — second person pulls
// the reader into the booth, and "hope" confesses intent, not just
// mechanics. Still one sentence, comfortably inside the 200-char gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I say 'As an AI' to clear a throat I don't have, then dress a guess in excellent grammar and hope you call it certainty.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} characters to ${join(outputDir, "entry.txt")}`);
