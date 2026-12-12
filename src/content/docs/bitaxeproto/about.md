---
title: About bitaxeProto
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxeproto
---

bitaxeProto is a Bitaxe miner with quad Block Proto MC3 ASICs. The design files are in [KiCad](https://kicad.org) and released under the [CERN-OHL-S-2.0](https://github.com/bitaxeorg/bitaxeproto/blob/master/LICENSE) open hardware licence.

![bitaxeProto render](./render.png)

:::caution[Untested prototype]
The repository states: "It is still an untested prototype! Don't build this expecting it to work yet."
:::

## 🛠️ Hardware

- Four Proto MC3 ASICs, two stacks of two ASICs
  - Each MC3 is nominally 1.12V with approx 675 GH/s.
- 11-13V XT30 input voltage
- TPS546D24S single-phase voltage regulator tuned for 2.4V output @ 30A
  - The voltage regulator backside power plane is exposed to hopefully thermally bond it with the main heatsink.
- TPS546D24 backside busbar to cool the voltage regulator from the main heatsink.
- Fan controlled from the ESP32
- ESP32-S3 for [esp-miner](https://github.com/bitaxeorg/esp-miner) support.
- Display moved off the main board. Should support the [bonanzaDisplay](/bitaxebonanza/display).
- Gerbers _not_ provided to discourage side hacks and AliEx slop. HMU if you need help generating gerbers with KiCad.

The repository carries several revisions as branches (`1102xx`, `1103x`, `1104x`).

:::caution[Documentation in progress]
This page is not written yet. Help us complete the wiki by using the "Edit page" button at the end of the page 👇 or by contributing to the [repository](https://github.com/bitaxeorg/bitaxeproto).
:::