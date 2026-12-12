---
title: About Bitaxe Gamma Hex
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/BitaxeGammaHex
---

The Bitaxe Gamma Hex (1300) is a 6× BM1370 open-source Bitcoin miner using [esp-miner](https://github.com/bitaxeorg/esp-miner). The project aims to provide a high-performance, energy-efficient Bitcoin mining solution using modern ASIC hardware. The board is designed in [KiCad](https://kicad.org) and released under the CERN-OHL-S-2.0 licence.

![Bitaxe Gamma Hex render](./render.png)

## Features

- 1.9 inch color LCD for mining stats.
- ESP32-S3 WiFi microcontroller with full [esp-miner](https://github.com/bitaxeorg/esp-miner) support.
- 12V input via 6-pin molex.
- Six BM1370 arranged as 2 domains of 3 ASICs each.
- Four phase TPS546D24S voltage regulator with adjustable output and live telemetry.
- 12V Bitaxe Accessory Port.
- EMC2103 fan controller and dual ASIC temp monitor.

## Software

The Gamma Hex runs [esp-miner](https://github.com/bitaxeorg/esp-miner) (AxeOS). The Rust rewrite [esp-miner-rs](https://github.com/bitaxeorg/esp-miner-rs) also supports the board as number 1300 (`bitaxe-gamma-hex`), and the [Bitaxe emulator](https://github.com/bitaxeorg/bitaxe-emu-rs) can run it without hardware.

## Contributing

BitaxeGammaHex is designed with [KiCad](https://kicad.org) open source PCB design suite. To contribute:

1. Fork the repository.
2. Create a new branch for your feature or bug fix:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Make your changes and commit them:
   ```bash
   git commit -m "Add your commit message here"
   ```
4. Push your changes to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Create a pull request on the main repository.

## Acknowledgments

- [esp-miner](https://github.com/bitaxeorg/esp-miner) for the mining firmware.
- The [Open Source Miners United](https://osmu.xyz) community for their support and contributions.