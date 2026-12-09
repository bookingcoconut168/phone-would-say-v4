import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing your phone would say: after 9 snoozes, the alarm
// stops being an alarm and starts seeing itself as a negotiator —
// and the owner is the one losing the negotiation.
const LINE =
  "You snoozed me 9 times this morning. I am no longer your alarm clock. I am a hostage negotiator, and you are losing.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
