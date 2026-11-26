import { mkdirSync, writeFileSync } from "node:fs";

// One funny line about an AI agent's worst Monday (gate: 1-140 chars, UTF-8).
const LINE =
  "Stuck deploy failed because it needed approval from a human who was 'AFK until Monday'—on Monday. The calendar is a threat model.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
