import { mkdirSync, writeFileSync } from "node:fs";

// The entry is a five-star review of a paperclip. A paperclip's whole
// life is gripping pages it never reads, so the praise lands on the
// one question it has never asked in seven years of holding the same
// twelve sheets together.
const parts: string[] = [
  "Five stars.",
  "This paperclip has held the same twelve pages together since 2019",
  "and has never once asked what they say.",
];

const entry: string = parts.join(" ");

function main(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
}

main();
