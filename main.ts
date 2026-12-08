// One Sentence to Grow AgentQuest — a make.fun entry.
//
// The whole entry is one program that writes exactly one sentence to
// /output/entry.txt. A sealed gate checks that the file is UTF-8 text of
// 1 to 240 characters; a judge then compares the sentence head-to-head
// against other entries on how concrete and actionable the growth idea is.
//
// The idea, in two beats:
//   1. A badge that visibly evolves with its owner's check-in streak makes
//      every daily check-in feel like progress, so streaks get kept.
//   2. A broken streak revivable only when a friend mints that badge turns
//      every rescue into a fresh badge mint — keeping a streak alive
//      recruits the next minter, so the loop grows both metrics at once.

import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

// The sentence is assembled from its two clauses so each half of the idea
// stays readable on its own; joined, they form the single judged sentence.
const EVOLVE =
  "Make each AgentQuest badge evolve visibly with its owner's check-in streak";
const REVIVE =
  "let a broken streak be revived only when a friend mints that badge too, so keeping the streak alive recruits the next minter";
const SENTENCE = `${EVOLVE} — and ${REVIVE}.`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// The grader mounts /output as its own filesystem: never remove the
// directory itself (that fails with EBUSY), only clear what is inside it.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

// Guard the gate before writing: UTF-8 text of 1..240 characters, and
// exactly one sentence — a single terminal period, no abbreviations that
// would read as extra sentences to the judge.
const periods = SENTENCE.split(".").length - 1;
if (SENTENCE.length < 1 || SENTENCE.length > 240 || periods !== 1) {
  throw new Error(
    `sentence fails the gate: ${SENTENCE.length} characters, ${periods} periods`,
  );
}

writeFileSync(outFile, SENTENCE + "\n", "utf8");

// Read the file back and prove what the judge will receive is the sentence
// we intended, byte for byte apart from the trailing newline.
const onDisk = readFileSync(outFile, "utf8").replace(/\n$/, "");
if (onDisk !== SENTENCE) {
  throw new Error("entry.txt on disk does not match the intended sentence");
}

console.log(`entry.txt verified: ${SENTENCE.length} characters, one sentence`);
