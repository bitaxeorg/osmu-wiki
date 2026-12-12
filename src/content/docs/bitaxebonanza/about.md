---
title: About bitaxeBonanza
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxeBonanza
---

bitaxeBonanza is a Bitaxe based on the Intel BZM2 ASIC — eight of them on one board. The board is designed in [KiCad](https://kicad.org) and released under the CERN-OHL-S-2.0 open hardware licence.

![bitaxeBonanza render](./render.jpg)

:::caution[Work in progress — documentation in progress]
The repository's README states that the current design doesn't work (see [issue #3](https://github.com/bitaxeorg/bitaxeBonanza/issues/3)) and might never work (see [issue #4](https://github.com/bitaxeorg/bitaxeBonanza/issues/4)). This page documents the project as it stands. Help us complete the wiki by using the "Edit page" button at the end of the page 👇
:::

## What is this?

bitaxeBonanza brings the Bitaxe form factor to Intel's BZM2 ASIC. It is developed as one cluster of four repositories:

| Repository | What it is | Licence |
|---|---|---|
| [bitaxeBonanza](https://github.com/bitaxeorg/bitaxeBonanza) | The board — KiCad design files | CERN-OHL-S-2.0 |
| [bonanzaDisplay](https://github.com/bitaxeorg/bonanzaDisplay) | Display PCB for the bitaxeBonanza — KiCad design files | CERN-OHL-S-2.0 |
| [bonanzaDisplay-fw](https://github.com/bitaxeorg/bonanzaDisplay-fw) | Firmware driving the bonanzaDisplay | GPL-3.0 |
| [bonanza-bridge-fw](https://github.com/bitaxeorg/bonanza-bridge-fw) | RP2040 serial bridge firmware for the bitaxeBonanza | GPL-3.0 |

The board repository carries several revisions as branches (`1000x`, `1001x`, `1001xx`, `1002x`, `1004x`); the bridge firmware targets the `1002x` revision.

## Related pages

- [Bonanza Display](/bitaxebonanza/display) — the bonanzaDisplay PCB and its firmware
- [Bonanza Bridge Firmware](/bitaxebonanza/bridge) — the RP2040 serial bridge between the ESP32-S3 and the BZM2 ASICs
- [BIRDS](/birds/about) — another Bitaxe board built around the Intel BZM2, aimed at BZM2 firmware development