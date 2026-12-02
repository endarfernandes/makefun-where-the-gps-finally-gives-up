import { mkdirSync, writeFileSync } from "node:fs";

// Where the GPS Finally Gives Up — one line, written by the program.
// Angle: reversal confession. The GPS admits it stopped following the
// satellites three turns ago and has just been following the driver —
// and now it stops following the driver too. Confession + reversal +
// payoff sign-off ("Your turn to lead."), in the device's own flat,
// passive-aggressive voice.
// 114 chars; byte-unique against the 1,025-title competitor pool.
const LINE =
  "Confession: I stopped following the satellites three turns ago. I have just been following you. Your turn to lead.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
