---
title: About bitaxe-emu-rs
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxe-emu-rs
---

bitaxe-emu-rs is a Bitaxe emulator. The ESP32-S3 of the board runs the miner firmware, and the rest of the board is modelled around it. A window shows the front of the board with its display, buttons and fans, next to the board telemetry and the firmware logs.

![The GammaHex running esp-miner-rs](./gammahex.png)

| Board menu | Firmware menu |
|---|---|
| ![The board menu](./board-menu.png) | ![The firmware menu](./firmware-menu.png) |

It is released under the Apache-2.0 licence.

## What is this?

Two crates make up the emulator:

- [`esp32s3-rax`](https://github.com/GPTechinno/esp32s3-rax), a repository of its own, taken by git from its `main` branch: the ESP32-S3. Its processor is [rax](https://github.com/Georges760/rax/tree/feat/xtensa-esp32s3)'s Xtensa LX7 interpreter; the crate models the memory map, the boot from the internal ROM, the peripherals and a Wi-Fi network around the chip, and has a headless runner, `esp32s3-run`. Nothing in it is specific to the Bitaxe.
- `bitaxe-emu` (this crate): the boards around the chip and the window.

## Boards

Every board number the [esp-miner-rs](/esp-miner-rs/about) firmware builds for, the NerdAxe boards included. The models cover:

- the ESP32-S3, booted from its internal ROM through the 2nd-stage bootloader to the application, from the flash image
- SSD1306 0.91" OLED (128×32, I2C) and ST7789 1.9" LCD (320×170, 8-bit parallel bus with DMA)
- TPS546D24A (PMBus) and TPS40305 + DS4432 + INA260 regulators, with their telemetry
- EMC2101, EMC2103, EMC2302 fan controllers and TMP1075 temperature sensors
- the BM13xx chain on UART1: CHIP_ID enumeration, address assignment, registers, PLL frequency, jobs, nonces searched on the host, and hash counters per domain and total
- power and heat: chip power from voltage, frequency and activity; heatsinks with a fan-dependent thermal resistance; regulator and board temperatures
- BOOT and RESET buttons, clickable on the board picture

## Running

Start `bitaxe-emu` without arguments, from a terminal or from the desktop's application menu. The window opens on the board and firmware chosen last (the Gamma 601 with the latest esp-miner-rs CI build at first), and its menus change everything while it runs. Click RESET to restart the chip; BOOT is held as long as the mouse button is. The choices are kept in `~/.config/bitaxe-emu/choice`.

For the firmware you can pick:

- the newest esp-miner-rs CI build for the board, or the newest ESP-Miner CI factory image, each of a branch
- the board's factory image of an ESP-Miner release (the newest by default), which holds the board settings and needs no token
- a flash image file, with the ELF of the application for its defmt logs

GitHub serves CI artifacts to authenticated clients only: the token comes from `GH_TOKEN`, `GITHUB_TOKEN`, or the GitHub CLI (`gh auth login`). Downloads are cached in `~/.cache/bitaxe-emu` and used when GitHub cannot be reached.

Every option has an environment variable (prefix `BITAXE_EMU_`), among them `--board`, `--flash`, `--firmware`, `--pool`, `--nvs`, `--headless`, `--skip-self-test`, `--persist` and `--display-png`:

```bash
# A local build of esp-miner-rs, headless for 10 s:
espflash save-image --chip esp32s3 --merge --flash-size 16mb \
  --partition-table partitions.csv esp-miner-rs esp-miner-rs-bitaxe-601.bin
bitaxe-emu --flash esp-miner-rs-bitaxe-601.bin --elf esp-miner-rs --headless 10

# Mining on a Stratum V1 pool already running on this machine, headless for 30 s:
bitaxe-emu --board 601 --firmware esp-miner-release \
  --pool 127.0.0.1:3333 --pool-user bitaxe-01 --skip-self-test --headless 30
```

With `--artifact <file> --artifact-pool` the emulator runs a small Stratum V1 pool inside itself that serves one ArtifactPool block artifact, and lets the ASIC chain return that block's winning nonce at once when it receives the matching job — the whole mining loop works at the pool's real difficulty.

### Wi-Fi

The chip's Wi-Fi MAC is emulated; the radio is not. The emulator surrounds it with a small network, in pure Rust: an access point `bitaxe-emu` (WPA2-Personal with the passphrase `bitaxe-emu`, or an open network with an empty password), behind it a router that gives the chip 10.0.2.15/24 by DHCP and carries its connections out through the host's sockets (NAT). `http://localhost:8080/` (`--http-port`) reaches the chip's web server, so a firmware without Wi-Fi settings is configured from the host: enter `bitaxe-emu` and the password on its setup page, save, restart.

## Building

The development environment is the flake (the stable Rust of `rust-toolchain.toml`, the Wayland libraries, the fonts, the ESP32-S3 ROM image and `espflash`): `direnv allow` (the local `.envrc` holds `use flake`), or prefix commands with `nix develop -c`. Then `cargo build --release` builds `target/release/bitaxe-emu`.

The `justfile` holds the usual tasks (`just` lists them): `build`, `run`, `test`, `check` (format and lints), `fmt`, `render` (the board pictures), `package` (`nix build`), `clean`, and `just emu <board feature> [arguments]`, which builds esp-miner-rs's firmware for that board from its checkout next to this one (`../esp-miner-rs`) and runs it:

```bash
just emu nerdaxe-5601
just emu bitaxe-601 --headless 60
```

## Installing with Nix

The flake also packages the emulator: `nix build` gives `result/bin/bitaxe-emu` and `result/bin/esp32s3-run`, and `nix run github:bitaxeorg/bitaxe-emu-rs` runs it. The package fetches the ESP32-S3 ROM image, so `--rom` is not needed, and installs a desktop entry with its icon. On NixOS there is a flake module (`programs.bitaxe-emu.enable`) and an overlay for `environment.systemPackages` / `home.packages`.

## Limits

- The radio is not emulated: its registers answer the calibration polls, and frames are exchanged whole with the emulated network. Its security is WPA2-Personal with CCMP, or none: no WPA3, WEP or TKIP.
- Hashing on the host is far slower than the chips: at the usual ticket difficulties a nonce is rare. The chips' hash counters run at full rate, so ESP-Miner, which reads its hashrate from them, sees the expected figure, but its self-test also counts nonces and fails its total hashrate check: `--skip-self-test` skips it.