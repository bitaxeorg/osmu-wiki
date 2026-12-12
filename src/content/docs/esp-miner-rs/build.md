---
title: Building & Flashing ESP-Miner-rs
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/esp-miner-rs
---

How to set up the toolchain, build ESP-Miner-rs and keep it (or other firmware) on your board. For what the firmware does, see the [overview](/esp-miner-rs/about).

## Install a release

Each [release](https://github.com/bitaxeorg/esp-miner-rs/releases) has one app image per board, `esp-miner-rs-bitaxe-<number>.bin`, after the number printed on the board (`esp-miner-rs-bitaxe-601.bin` for a Gamma 601), or `esp-miner-rs-nerdaxe-<number>.bin` for a NerdAxe (see the [board table](/esp-miner-rs/about#supported-boards)). The web interface is in the image: there is no `www.bin` to upload.

- **From ESP-Miner:** rename the image to `esp-miner.bin`, then upload it as the firmware on the update page of AxeOS, which refuses a file of any other name (every version of it). The board keeps its settings: both firmwares share them in the NVS.
- **From esp-miner-rs:** its update page takes the image under any name, and once Check finds a newer release, its Update button has the board download its own image. Since 0.5.0, an update needs a short press of the BOOT button in the 120 s before (the update page can turn this off).
- **Back to ESP-Miner:** upload its `esp-miner.bin` on the update page of esp-miner-rs. AxeOS's pages come from the `www` partition, which esp-miner-rs leaves as it was, unless a custom web interface was uploaded there: then upload ESP-Miner's `www.bin` too.
- **From NerdOS, on a NerdAxe:** rename the image to `esp-miner-<model>.bin` (`esp-miner-NerdAxe.bin`, `esp-miner-NerdAxeGamma.bin` or `esp-miner-NerdAxeGaia.bin`), the only name NerdOS's update page takes, then upload it there (with its one-time code when NerdOS asks for one). At its first start esp-miner-rs takes NerdOS's Wi-Fi, pools, frequency, core voltage, fan and best difficulty; its other settings (profiles, dual pools, alerts, Influx) have no counterpart here. Back to NerdOS: the `esp-miner-<model>.bin` of its release on the update page of esp-miner-rs, or its web flasher; NerdOS finds its own settings as it left them.

## Setting up the toolchain

### Nix user

`flake.nix` provides everything: the Xtensa `esp` Rust toolchain, `espflash`, `probe-rs` and `just`. CI builds with it too.

```bash
nix develop
```

or, with [direnv](https://direnv.net), `use flake` in your `.envrc`, next to your machine-specific values (`WIFI_SSID`, `WIFI_PASSWORD`, `PROBE_RS_PROBE`).

### Other

- Install [Rust](https://esp-rs.github.io/book/installation/installation.html#rust-installation)
- Follow the [espup](https://esp-rs.github.io/book/installation/installation.html#espup) installation guide
  - Skip §3.2 "RISC-V Targets Only", as our target is the Xtensa ESP32-S3
  - In §3.3 "RISC-V and Xtensa Targets" you can install only the esp32s3 target: `espup install -t esp32s3`
  - Skip §3.4 "std Development Requirements", as we are `#[no_std]`
- Install [probe-rs](https://docs.esp-rs.org/book/tooling/debugging/probe-rs.html) if you use the `USB-JTAG-SERIAL` peripheral (recommended), or [espflash](https://esp-rs.github.io/book/tooling/espflash.html)

## Build and run

Every build needs exactly one board feature: the number printed on the board (`bitaxe-401`), or the board name for its latest revision (`bitaxe-supra`, see the [board table](/esp-miner-rs/about#supported-boards)).

The dev profile can be one or more orders of magnitude slower than release, and may cause issues with timing-sensitive peripherals of `esp-hal`: use `--release` for anything you flash.

Flashing writes the AxeOS partition table (`firmware/partitions.csv`, 16 MB): the probe-rs runner and `espflash flash --partition-table partitions.csv` both take it. After an update from the web interface, the bootloader starts the OTA partition: erase `otadata` (`espflash erase-parts otadata`) for a newly flashed image to run.

WiFi credentials are optional at build time: they are the defaults of the settings, used until the network page changes them. Without them, set the WiFi up from the access point.

### Using Just

- Set default WiFi credentials if you want: `just WIFI_SSID=my_ssid WIFI_PASSWORD=my_password run gamma`
- `just build gamma` to build esp-miner-rs for the [BitaxeGamma](https://github.com/bitaxeorg/bitaxeGamma), `just build 401` for a [BitaxeSupra](https://github.com/bitaxeorg/bitaxeSupra) 401
- `just run gamma` to build, flash and run esp-miner-rs on the connected board
- `just test` to run the `miner-core` tests on the host
- `just display-assets <ESP-Miner>/main <LVGL>/src/font/lv_font_unscii_16.c` to regenerate the display fonts and images

### Manually

```bash
cd firmware
cargo build --release --features=bitaxe-gamma   # with WIFI_SSID and WIFI_PASSWORD set for default credentials
cargo run --release --features=bitaxe-gamma
```

`cargo test` from the repository root runs the `miner-core` tests on the host.

### CI builds

CI builds every board number and keeps its firmware as the artifact `esp-miner-rs-bitaxe-<number>`: the ELF, for probe-rs or espflash, and the app image `.bin`, for the update page. These builds have no WiFi credentials: they start the setup access point.

## Code layout

- `firmware/` — the firmware for the ESP32-S3: board values, core regulator, cooling, chip power, the ASIC chain, auto-tune, debug reports, pool sessions, time, settings, networking, the web interface, OTA and statistics, and the displays
- `miner-core/` — the hardware independent logic (block header, share check, job book, Stratum V2 client, DATUM, auto-tune grid, statistics, scoreboard, JSON, units, screen carousel and text drawing), tested on the host
- `tools/display-assets/` — converts the LVGL fonts and images of ESP-Miner's `main/` into the display assets of the firmware
- Drivers: [bm13xx-rs](https://github.com/GPTechinno/bm13xx-rs) for the ASICs, [tps546](https://github.com/GPTechinno/tps546), [emc2101](https://github.com/Georges760/emc2101-rs), [emc2103](https://github.com/Georges760/emc2103-rs), [emc230x](https://github.com/retroctrl/emc230x), [tmp1075](https://github.com/JanekGraff/tmp1075-rs), [ds4432](https://github.com/w3irdrobot/ds4432), [ina260](https://github.com/therealprof/ina260) and [ssd1306](https://github.com/rust-embedded-community/ssd1306)

## Changelog

`CHANGELOG.md` lists the changes of each version and the ESP-Miner commit it is compatible with (API, settings, updates, accessory port, BLE setup). A release's notes on GitHub are its section.