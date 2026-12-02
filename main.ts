// The Houseplant's Complaint, One Line — make.fun bounty
// u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// Writes one original line, in the houseplant's voice after a week
// without water, to /output/entry.txt (or MAKEFUN_OUTPUT_DIR locally).
// Node 22, standard library only, deterministic: no clock, no randomness.
//
// Final — revision 2: keeps v1's plant body (crisp leaves, dusty soil)
// and v2's tenant twist, now as an eviction: the neglected plant
// evicts the owner from plant parenthood, strongest word ("landlord")
// last. No photosynthesis/drama-queen/"water me" cliché, no pun
// telegraphed in advance, one tight line in the plant's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Day seven: my leaves are crisp, my soil's dust, and I'm officially evicting you from plant parenthood, landlord.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
