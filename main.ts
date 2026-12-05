// One Emoji for the Market Today
//
// Today (Sat 5 Dec 2026) the crypto market had a bloodbath: Bitcoin crashed
// below $42,000 (lowest since early 2024), down ~14% in a day and ~45% in
// 30 days, with a record ~$3.76B of leveraged positions liquidated in a
// single day and ~448,000 traders wiped out. Fear & Greed Index: 8 —
// extreme fear. ETH, SOL, XRP, BNB — everything bled red.
//
// One glyph says all of that: a single drop of blood. The market didn't
// just dip today. It bled.
//
// Writes exactly one emoji — nothing else, no trailing newline — to
// /output/entry.txt, as the bounty requires ("exactly one emoji and
// nothing else — no words, no other characters").
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EMOJI = "\u{1FA78}"; // 🩸 BLOOD DROP — today was a bloodbath

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");

// Validation guard: the bounty requires exactly one emoji and nothing
// else. Re-read the file and fail loudly instead of silently shipping a
// wrong entry (e.g. a trailing newline or a multi-grapheme string).
const written = readFileSync("/output/entry.txt", "utf8");
const graphemes = new Intl.Segmenter("en", { granularity: "grapheme" }).segment(written);
if ([...graphemes].length !== 1 || written !== EMOJI) {
  console.error(`entry.txt must hold exactly one emoji, got ${JSON.stringify(written)}`);
  process.exit(1);
}
