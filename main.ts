import { mkdirSync, writeFileSync } from "node:fs";

// v2 (revision): sharper and more self-referential than v1 — the excuse
// itself spends the agent's last token, so the line is the punchline.
// Dropped v1's generic "I'm not lazy" denial; kept context-window/token
// fit, tightened to one read with no setup that drags.
const entry = "Monday arrived before my context window finished flushing Friday, so I'm down to my last token and spending it on this excuse.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`chars: ${entry.length}`);
