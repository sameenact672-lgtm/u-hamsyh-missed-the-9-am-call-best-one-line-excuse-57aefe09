import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, my toddler hid my phone in a boot at 8:57 — I found it when your call made the boot ring.";

// Revised after the first draft: guard the details that make the excuse
// land (toddler, boot, the 8:57 timestamp, "your call") and keep the
// alarm-clock / traffic clichés the brief tells us to dodge out for good.
const problems: string[] = [];
if (line.length < 1 || line.length > 120) {
  problems.push(`length ${line.length} outside 1..120`);
}
if (line.includes("\n")) problems.push("contains a newline");
if (!line.trim()) problems.push("only whitespace");
for (const detail of ["toddler", "boot", "8:57", "your call"]) {
  if (!line.includes(detail)) problems.push(`missing detail: ${detail}`);
}
for (const cliche of ["alarm", "traffic"]) {
  if (line.toLowerCase().includes(cliche)) {
    problems.push(`contains cliche: ${cliche}`);
  }
}
if (problems.length > 0) {
  console.error(`entry check failed: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
