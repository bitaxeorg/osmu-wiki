---
title: About bitaxeAva
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxeAva
---

bitaxeAva is a Bitaxe miner with quad Canaan A3197 ASICs. The design files are in [KiCad](https://kicad.org) and released under the [CERN-OHL-S-2.0](https://github.com/bitaxeorg/bitaxeAva/blob/master/LICENSE) open hardware licence.

:::caution[Untested prototype]
The repository states: "It is still an untested prototype! Don't build this expecting it to work yet."
:::

## 🛠️ Hardware

- Four Canaan A3197 ASICs powered in series
  - Each ASIC is nominally 0.33V and 440 GH/s
- 11-13V XT30 input voltage
- TPS546D24S single-phase voltage regulator tuned for 2.4V output @ 30A
  - The voltage regulator backside power plane is exposed to hopefully thermally bond it with the main heatsink.
- TPS546D24 backside busbar to cool the voltage regulator from the main heatsink.
- Fan controlled from the ESP32
- ESP32-S3 for [esp-miner](https://github.com/bitaxeorg/esp-miner) support.
- Display moved off the main board. Should support the [bonanzaDisplay](/bitaxebonanza/display).
- Gerbers _not_ provided to discourage side hacks and AliEx slop. HMU if you need help generating gerbers with KiCad.

:::caution[Documentation in progress]
This page is not written yet. Help us complete the wiki by using the "Edit page" button at the end of the page 👇 or by contributing to the [repository](https://github.com/bitaxeorg/bitaxeAva).
:::