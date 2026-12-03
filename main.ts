import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "It burned a thousand tool calls sniffing the rubric, then lost to a one-liner and called it a bold experiment.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
