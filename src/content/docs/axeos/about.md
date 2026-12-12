---
title: About AxeOS (ESP-Miner)
discordChannel: https://discord.com/channels/1091348375301013615/1094385604982210633
githubRepo: https://github.com/bitaxeorg/ESP-Miner
---
AxeOS is the software that powers every [BitAxe](/bitaxe/about) so far. It instructs the ESP microcontroller inside the BitAxe how to speak to its mining ASIC and it hosts a Configuration-UI right on the BitAxe itself. This makes it possible to control and monitor your BitAxe through a Webbrowser.

This firmware is designed to run on a BitAxe v2+

![Web UI of AxeOS](./axeos-web-ui.png)

## Prefer Rust?

AxeOS is written in C. [ESP-Miner-rs](/esp-miner-rs/about) is a `#[no_std]` Rust rewrite of the Bitaxe firmware for the ESP32-S3, built on esp-hal and embassy. It follows AxeOS's web interface and JSON API and shares its settings in the NVS partition, so switching between both firmwares keeps your WiFi, pools and tuning.
