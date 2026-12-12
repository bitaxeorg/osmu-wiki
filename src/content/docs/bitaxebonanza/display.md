---
title: Bonanza Display
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bonanzaDisplay
---

The bonanzaDisplay is the display PCB for the [bitaxeBonanza](/bitaxebonanza/about). The board is designed in [KiCad](https://kicad.org) and released under the CERN-OHL-S-2.0 open hardware licence. Its firmware lives in the [bonanzaDisplay-fw](https://github.com/bitaxeorg/bonanzaDisplay-fw) repository (GPL-3.0).

## bonanzaDisplay-fw

The firmware drives a **SSD1322-based 256×64 OLED display** from a **Raspberry Pi Pico 2W** using the **LVGL** graphics library. The display is connected via an **8080 8-bit parallel interface**, driven by the RP2350's PIO state machine with DMA for zero-CPU-overhead framebuffer transfers.

### Features

- **SSD1322 256×64 OLED** — 4-bit grayscale (16 shades)
- **8080 parallel bus** via PIO hardware — ~2.9 MHz byte rate
- **DMA** transfers framebuffer to PIO TX FIFO with no CPU involvement
- **LVGL 9.x** rendering — L8 (8bpp) with automatic 4bpp packing
- **Double-buffered** full-screen render mode
- **Pixel Emulator** custom bitmap font (8px, 12px, 16px)

### Hardware

| Component | Description |
|-----------|-------------|
| Raspberry Pi Pico 2W | RP2350, dual Cortex-M33 @ 150 MHz, 520 KB SRAM, 4 MB flash |
| SSD1322 OLED module | 256×64 pixels, 4-bit grayscale, 8080/6800 parallel interface |

### Wiring — Pico 2W to SSD1322 display module

| Pico 2W pin | GPIO | Signal | Display pin |
|-------------|------|--------|-------------|
| Pin 1 | GP0 | D0 | 4 (D0/CLK) |
| Pin 2 | GP1 | D1 | 5 (D1/DIN) |
| Pin 4 | GP2 | D2 | 6 (D2) |
| Pin 5 | GP3 | D3 | 7 (D3) |
| Pin 6 | GP4 | D4 | 8 (D4) |
| Pin 7 | GP5 | D5 | 9 (D5) |
| Pin 9 | GP6 | D6 | 10 (D6) |
| Pin 10 | GP7 | D7 | 11 (D7) |
| Pin 11 | GP8 | RD# | 12 (E/RD#) |
| Pin 12 | GP9 | WR# | 13 (R/W#) |
| Pin 14 | GP10 | DC# | 14 (D/C#) |
| Pin 15 | GP11 | RES# | 15 (RES#) |
| Pin 16 | GP12 | CS# | 16 (CS#) |
| Pin 36 | 3V3 OUT | 3V3 | 2 (VCC_IN) |
| Pin 38 | GND | GND | 1 (GND) |

> **Note:** The display module must be configured for **8080 parallel mode** (BS0/BS1 resistors). Pin 3 (NC) is not connected.

### Building

Prerequisites: [Pico SDK 2.x](https://github.com/raspberrypi/pico-sdk) installed at `~/pico-sdk` (or set `PICO_SDK_PATH`), the `arm-none-eabi-gcc` toolchain, `cmake`, `make` and [picotool](https://github.com/raspberrypi/picotool) for flashing.

```bash
mkdir build && cd build
cmake -DPICO_BOARD=pico2_w ..
make -j
```

### Flashing

```bash
picotool load build/bonanzaDisplay.uf2 -f && picotool reboot
```

Or hold BOOTSEL while connecting USB, then drag `build/bonanzaDisplay.uf2` to the mounted drive.