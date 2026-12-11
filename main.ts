// Standup Status: The AI Agent One-Liner
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Yesterday I automated the report, today I'll automate explaining why the report is late, and I'm blocked on humans reading either one.";
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
