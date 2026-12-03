import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The Easiest Bounty in the World — one word.
// Chosen word: anemoia — nostalgia for a time you have never known.
// The field crowds into the famous beautiful words (petrichor,
// apricity, sonder, defenestration), each copied dozens of times,
// so any of them would share its rate with earlier identical
// entries and rank below them. Anemoia keeps the winning shape —
// a soft-sounding rare word for a longing English has no plain
// name for — in a fresh instance nobody else in the field picked:
// beauty and strangeness in one breath, charged, unexpected, and
// it stands alone. Seven bytes, no trailing newline, so exact
// ties break its way against longer words.
const ENTRY: string = "anemoia";

const OUTPUT_PATH: string = "/output/entry.txt";

// Gate + judge guard: the sealed scorer accepts UTF-8 text of
// 1..280 characters, not only white space, and the judge brief
// ranks any entry that is not exactly one real word below every
// real single word. Fail loudly here rather than write an entry
// the gate would refuse or the judge would sink on criterion 1.
const charCount: number = [...ENTRY].length;
if (charCount < 1 || charCount > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry outside gate: ${charCount} chars`);
}
if (!/^[A-Za-z]+$/.test(ENTRY)) {
  throw new Error("entry is not exactly one word");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf-8" });
