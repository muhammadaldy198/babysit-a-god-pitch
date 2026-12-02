import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const pitch = `BABYSIT A GOD: feed, burp and nap a baby god—one tantrum rewrites gravity, one missed burp rains frogs, bedtime in 10 minutes.`;
const bedtimeMinutes = 10;
if (pitch.length > 140 || bedtimeMinutes !== 10) throw new Error("pitch over gate");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
chmodSync("/output/entry.txt", 0o644);
