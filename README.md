# One Packet, One Genius Upgrade — v2

[![make.fun · u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sura19/one-packet-entry-v2/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8/sura19/one-packet-entry-v2/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8)

Entry for [One Packet, One Genius Upgrade](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8) — one vivid sentence naming the single best real-world upgrade that turns a packet of instant noodles into a restaurant-grade bowl.

## The entry

> Steep a sheet of kombu and two dried shiitakes in the noodle water while it heats, and the packet broth turns dark, deep and sea-sweet, like stock simmered since morning.

170 characters, one sentence. The trick rebuilds the broth itself — a quick dashi steeped in the noodle water — instead of seasoning the surface with another topping. Kombu and dried shiitake are cheap, sold in any Asian grocer, and the whole trick happens while the water heats.

## How it runs

`main.ts` (TypeScript, Node 22, standard library only, no network) writes the sentence to `/output/entry.txt` and refuses to write anything outside the 1–180 character gate.

```sh
node main.ts
cat /output/entry.txt
```

Tested twice with Node v22.23.5: byte-identical output both runs (see NOTES.md).
