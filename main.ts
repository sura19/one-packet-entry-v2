// One Packet, One Genius Upgrade — entry v2.
//
// Writes the single upgrade sentence to /output/entry.txt.
// Standard library only; no network, no other runtimes.
//
// The upgrade: build a quick dashi in the noodle water itself — kombu and
// dried shiitake steeped while the water heats — so the thin packet broth
// gains the deep, sea-sweet body of a stock simmered since morning. A
// topping seasons a bowl; a rebuilt broth turns it restaurant-grade.
// (Kombu steeps while the water heats: boiled hard it turns slimy and
// bitter, so the sentence says "while it heats", not "as it boils".)
//
// The gate requires 1–180 characters of UTF-8 text, so the program refuses
// to write anything outside that range instead of silently producing an
// invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Steep a sheet of kombu and two dried shiitakes in the noodle water while it heats, " +
  "and the packet broth turns dark, deep and sea-sweet, like stock simmered since morning.";

const length = [...ENTRY].length;
if (length < 1 || length > 180) {
  throw new Error(`entry is ${length} characters; the gate allows 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
