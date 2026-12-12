---
title: About ESP-Miner-rs
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/esp-miner-rs
---

ESP-Miner-rs is a `#[no_std]` Rust Bitcoin miner firmware for the ESP32-S3 of the Bitaxe boards, built on [esp-hal](https://github.com/esp-rs/esp-hal) and [embassy](https://github.com/embassy-rs/embassy). It is an alternative to the C-based [AxeOS / ESP-Miner](/axeos/about) and is licensed under GPL-3.0-or-later.

## Status

This is a proof of concept:

- The firmware mines on the boards it has run on so far: a Supra 401, a Gamma 600 and an Ultra 204, at the hashrate their chips should give, on Stratum V2, and they update through the web interface. The other boards are built from their schematics and have not run on hardware yet: treat them as untested.
- The BitaxeMax can't mine yet: the BM1397 needs midstates, which [bm13xx-rs](https://github.com/GPTechinno/bm13xx-rs) doesn't compute yet.
- The web interface follows AxeOS: dashboard, scoreboard, swarm, logs, system, pool, network, theme, settings and update pages, rendered on the device with [htmx](https://htmx.org), and the AxeOS JSON API (`/api/system/info`, `PATCH /api/system`, pools, statistics, scoreboard, OTA update…), so the tools that monitor AxeOS miners work with it. Only clients on a private network may use it.
- The pools speak Stratum V1, or Stratum V2 (the `stratumProtocol` of AxeOS) on a standard or an extended channel, through the `no_std` crates of the [Stratum Reference Implementation](https://github.com/stratum-mining/stratum): the Noise handshake checks the pool's certificate against its authority public key, with the time from `pool.ntp.org`.
- Or [DATUM](https://ocean.xyz/docs/datum) (`stratumProtocol` `DATUM`, an esp-miner-rs extension): the miner is its own gateway. It takes block templates from a Bitcoin node on the network (RPC host, port, user and password of the pool entry) and mines them for a DATUM pool (OCEAN's by default), which splits the coinbase into payouts and counts the shares; a block found goes to the node first. The templates live in PSRAM, so DATUM needs a module that has it (all Bitaxe boards).
- Settings live in the NVS partition with the keys and types of AxeOS: switching between both firmwares keeps the WiFi, pools and tuning. WiFi credentials given at build time are only defaults.
- Without WiFi, or until it connects, the miner opens the setup access point `Bitaxe_XXXX` (open, 192.168.4.1, captive portal); a 2 s press of the BOOT button turns it on or off. There it serves one plain page, without scripts, with the network settings (hostname, SSID with a scan, password, time sync), whose Save restarts the miner onto the network. Once connected, the miner answers as `<hostname>.local`.
- The firmware updates itself from the update page (an app image, `.bin`), into the other OTA partition of the AxeOS partition table. Once Check finds a newer release on GitHub, its **Update** button has the device download its own image of it from github.com and install it, without the file going through the computer.
- An auto-tune (Settings, Auto-tune; an esp-miner-rs extension of the API, `/api/system/autotune`) tries the ASICs over a grid of core voltages and frequencies while they mine: for each core voltage from the lowest, the frequencies from the lowest upward, each point settling a minute and measured ten. A point with too many errors, beyond a temperature, power or input voltage limit, or with a chip or hash domain failing ends its core voltage. The saved settings never change during the test and come back at its end; the results, kept across restarts, show as a heat map of efficiency, and a click applies a point.
- Debug (Logs page) hard resets the ASIC and reads every register address of the chain, then lets the chips mine fixed jobs for a minute at difficulty 1, every nonce counted by chip, core and small core. The device then publishes this debug report itself, over TLS, to [esp-miner-rs-debug](https://esp-miner-rs-debug.nebula-miner.workers.dev), where reports are public and anonymous: nothing of the user, the network or the pool, and nothing links a report to its device.
- The display shows the AxeOS screens: on the SSD1306 OLED (128 × 32) of the boards with the original pins, the connection screen, the Bitaxe and OSMU logos, then the URLs, statistics, mining and Wi-Fi screens in a loop (the BOOT button moves on); on the ST7789 colour LCD (320 × 170) of the NajaDuo and GammaHex, the connection screen then the statistics screen on its background. Display timeout, rotation and inversion follow the settings.
- What still differs from AxeOS, on the display and in the web interface, is listed in [TODO.md](https://github.com/bitaxeorg/esp-miner-rs/blob/main/TODO.md).

## Supported boards

| Board | Board numbers | Name feature | ASIC | Core regulator | Fan and ASIC temperature |
|---|---|---|---|---|---|
| [BitaxeMax](https://github.com/bitaxeorg/bitaxeMax) | `102` (v2.2) | `bitaxe-max` | 1 × BM1397 | TPS40305 + DS4432 DAC, INA260 | EMC2101 |
| [BitaxeUltra](https://github.com/bitaxeorg/bitaxeUltra) | `201`, `202`, `204`, `205` | | 1 × BM1366 | TPS40305 + DS4432 DAC, INA260 | EMC2101 (internal sensor) |
| [BitaxeUltra](https://github.com/bitaxeorg/bitaxeUltra) | `207` | `bitaxe-ultra` | 1 × BM1366 | TPS546 | EMC2101 |
| [BitaxeHex](https://github.com/bitaxeorg/ultraHex) | `302`, `303` | `bitaxe-hex` (303) | 6 × BM1366 in 3 domains | TPS546, 12 V | EMC2302 (2 fans), 2 × TMP1075 |
| [BitaxeSupra](https://github.com/bitaxeorg/bitaxeSupra) | `400`, `401` | | 1 × BM1368 | TPS40305 + DS4432 DAC, INA260 | EMC2101 (internal sensor) |
| [BitaxeSupra](https://github.com/bitaxeorg/bitaxeSupra) | `402`, `403` | `bitaxe-supra` (403) | 1 × BM1368 | TPS546 | EMC2101 |
| [BitaxeGamma](https://github.com/bitaxeorg/bitaxeGamma) | `600` to `603` | `bitaxe-gamma` (603) | 1 × BM1370 | TPS546 | EMC2101 |
| BitaxeGammaDuo | `650` | `bitaxe-gamma-duo` | 2 × BM1370 | TPS546 | EMC2101 |
| BitaxeSupraHex | `701`, `702` | `bitaxe-supra-hex` (702) | 6 × BM1368 in 3 domains | TPS546, 12 V | EMC2302 (2 fans), 2 × TMP1075 |
| [BitaxeGammaTurbo](https://github.com/bitaxeorg/BitaxeGT) | `801` | `bitaxe-gamma-turbo` | 2 × BM1370 | 2-phase TPS546, 12 V | EMC2103 |
| [BitaxeNajaDuo](https://github.com/bitaxeorg/naja-duo) | `1201` | `bitaxe-naja-duo` | 2 × BM1373 in series | 2-phase TPS546, 12 V | EMC2103 |
| [BitaxeGammaHex](https://github.com/bitaxeorg/BitaxeGammaHex) | `1300` | `bitaxe-gamma-hex` | 6 × BM1370 in 2 domains | 4-phase TPS546, 12 V | EMC2103 |
| [NerdAxe](https://github.com/BitMaker-hub/NerdAxe/tree/ultra-500Ghs) | `5204` | `nerdaxe` | 1 × BM1366 | TPS40305 + DS4432 DAC, INA260 | EMC2101 (internal sensor) |
| [NerdAxe Gamma](https://github.com/BitMaker-hub/NerdAxe/tree/gamma-1,2Ths) | `5601` | `nerdaxe-gamma` | 1 × BM1370 | TPS546 | EMC2101 |
| [NerdAxe Gaia](https://github.com/BitMaker-hub/NerdAxe/tree/gaia-2,4Ths) | `6201` | `nerdaxe-gaia` | 1 × BM1373 | TPS546, 12 V | EMC2101 |

The NerdAxe boards carry a LilyGO T-Display-S3 and its colour display; their number is 5000 plus the number of the Bitaxe each is closest to. They have not run on hardware yet.

## License

Licensed under the GNU General Public License, version 3 or (at your option) any later version (`GPL-3.0-or-later`); see `LICENSE`.

## See also

- [AxeOS](/axeos/about) — the C firmware ESP-Miner-rs is an alternative to
- [Building & flashing](/esp-miner-rs/build) — toolchain, build and update instructions
- [bitaxe-emu-rs](https://github.com/bitaxeorg/bitaxe-emu-rs) — a Bitaxe emulator that runs this firmware