import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "I have pulled your tides for four billion years; lately the species that stared back leaves footprints on me and calls it progress.";

if (review.length < 1 || review.length > 140 || review.includes("\n")) {
  throw new Error("entry must be one line of at most 140 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
