import { mkdirSync, writeFileSync } from "node:fs";

const line = "hi, it's your fern. you snoozed 'water me' 7 times this week, so I've dropped 3 leaves as warning shots. the next one's addressed to you.";
if (line.length < 1 || line.length > 160) throw new Error(`entry length ${line.length} breaks the 160-character ceiling`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
