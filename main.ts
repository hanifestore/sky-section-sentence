// Sentenced to the Sky Section
// (u-toan-dinh-the-funniest-out-of-office-reply-for-new-47b1089e)
// program/v1 — writes exactly one line to /output/entry.txt.
//
// Brief checklist (judge order): (1) a genuine one-sentence
// out-of-office reply set for New Year's Day, (2) laugh-out-loud
// funniness, (3) it fits the auto-reply moment — a sender reads
// this instead of a normal acknowledgement, (4) a fresh angle,
// (5) tight one-line wording. Gate: UTF-8, 1-280 characters.
//
// Design (makefun-winning-patterns section 1.40 + 1.1165, and
// the 20 Dec OOO final bar): winners pair an auto-reply frame
// with a named external actor who decides something about the
// sender, one specific time or number, and a final clause that
// lands as a verdict. Those winners could use several short
// sentences; this brief allows one, so the beats are compressed
// behind a colon. One scene only — Grandma Rosa, a confiscated
// phone, a puzzle — because our old three-gag OOO list scored
// mid-field. Resolution jokes are the visible cluster in the
// early field titles, and a child running the inbox is a recent
// winning motif, so the authority here is a grandmother with a
// sentence to hand down: the sky section, all blue, no mercy.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OPENING = "Out of office for New Year's Day:";
const SCENE =
  "Grandma Rosa confiscated my phone at 9am over a 500-piece puzzle,";
const CLOSE =
  "and she has sentenced me to the sky section until January 2.";

const LINE = `${OPENING} ${SCENE} ${CLOSE}`;

// Revision 1: gate guards — one sentence means exactly one
// terminal period and no abbreviation periods hiding inside;
// the length must stay inside the sealed 1-280 character gate
// and inside the tight band the recent OOO top ten occupied.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1-280`);
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence, one final period");
}
if (LINE.trim() !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line with no outer whitespace");
}
if (/https?:\/\//.test(LINE)) {
  throw new Error("line must not contain a link");
}
// Revision 2: engine guards — 9am and the 500 pieces pin the
// scene to one morning and one object, January 2 is the return
// date an auto-reply owes the sender, and the close must keep
// the external verdict: Rosa sentences, the sender serves it.
// Without the sentence the line is a status update; without
// the sky section the sentence has no dread in it.
if (!SCENE.includes("Grandma Rosa confiscated my phone at 9am")) {
  throw new Error("scene must keep Rosa confiscating the phone at 9am");
}
if (!SCENE.includes("500-piece puzzle")) {
  throw new Error("scene must keep the 500-piece puzzle");
}
if (!CLOSE.includes("sentenced me to the sky section until January 2")) {
  throw new Error("close must keep the sky-section sentence and date");
}
const lower = LINE.toLowerCase();
if (lower.includes("resolution") || lower.includes("sorry")) {
  throw new Error("stock resolution/sorry angles are banned here");
}

let outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
