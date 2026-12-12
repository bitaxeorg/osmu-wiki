---
title: About Turbo Touch
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/turbo-touch
---

Turbo Touch is an open hardware project featuring an ESP32-S3 microcontroller driving a 4.3LCD-ST7262-GT911 capacitive touch display. This accessory is designed specifically for the Bitaxe ecosystem, utilizing the [Bitaxe Accessory Port (BAP)](/bitaxe/bap). Turbo Touch is the first accessory to leverage the BAP, enabling new interactive and display capabilities for Bitaxe-based projects. It is released under the CERN-OHL-S v2 licence.

## Features

- **ESP32-S3** microcontroller for high-performance touch and display control
- **GT911** capacitive touch controller for responsive multi-touch input
- **Bitaxe Accessory Port (BAP)** interface for seamless integration with Bitaxe devices
- Open hardware design under the CERN-OHL-S v2 license

## Repository contents

- `turbo-touch.kicad_sch` — KiCad schematic for the Turbo Touch board
- `turbo-touch.kicad_pcb` — KiCad PCB layout
- `3d` — 3D models of components for enclosure and mechanical design
- `bitaxe.pretty` — custom KiCad footprints
- `datasheets` — datasheets for key components
- `Manufacturing` — files for PCB fabrication and assembly
- `Original` — reference and legacy files

## Getting started

1. **Hardware**
   - Download the KiCad project files and open them in [KiCad](https://kicad.org/).
   - Review the schematic and PCB layout.
   - Use the files in the `Manufacturing` directory to order PCBs and assemble the board.
2. **Firmware**
   - The ESP32-S3 firmware interfaces with the GT911 touch controller and communicates with the Bitaxe host via BAP. See the related [BAP-GT-TOUCH](https://github.com/bitaxeorg/BAP-GT-TOUCH) repository for an ESP32-S3 firmware for a 4.3" ST7262 + GT911 touch display on the BAP.
3. **Integration**
   - Connect Turbo Touch to your Bitaxe device using the BAP connector.
   - Power up and test touch functionality.

:::caution[Documentation in progress]
This page is not written yet. Help us complete the wiki by using the "Edit page" button at the end of the page 👇 or by contributing to the [repository](https://github.com/bitaxeorg/turbo-touch).
:::