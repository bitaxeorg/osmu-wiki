---
title: About BIRDS
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxeBIRDS
---

The Bitaxe Intel Reference Design System (BIRDS) is a quad Intel BZM2 ASIC miner for BZM2 firmware development. The design files are in [KiCad](https://kicad.org) and released under the [CERN-OHL-S-2.0](https://github.com/bitaxeorg/bitaxeBIRDS/blob/pico/LICENSE) open hardware licence.

![BIRDS render](./render.png)

:::caution[Untested prototype]
The repository states: "It is still an untested prototype! Don't build this expecting it to work out of the box. Do build it if you want to hack on some rad stuff."
:::

## 🛠️ Hardware

- Four Intel BZM2 ASICs, powered in series.
  - Each BZM2 is nominally 0.7V with approx 350 GH/s @ 1.15 GHz hash frequency.
  - On-chip digital temperature and voltage sensors
  - ntime rolling
  - decent cross-domain level shifting, that _hopefully_ works.
- 11-13V XT30 input voltage
- TPS546D24S single-phase voltage regulator tuned for 2.8V output @ 20A
  - The voltage regulator backside power plane is exposed to hopefully thermally bond it with the main heatsink.
- New fan control strategy (no more EMC2101)
- Controlled by the [RaspberryPi Pico 2W](https://www.raspberrypi.com/products/raspberry-pi-pico-2/) featuring the RP2350 microcontroller and an Infineon CYW43439 WiFi SoC
  - Rumored to have good embedded Rust support
  - Programmable IO controller for integrating with the gnarly 5Mbaud, 9bit serial on the BZM2
  - Preliminary support with the [bitaxe-raw-pico](https://github.com/bitaxeorg/bitaxe-raw/tree/pico) firmware.
    - Note: this targets the RP2040 in the Pico. It's pin compatible with the RP2350-based Pico 2.
- Gerbers _not_ provided to discourage side hacks and AliEx slop. HMU if you need help generating gerbers with KiCad.

The repository carries two branches: `pico` (the default, Pico 2W-based) and `rp2040`.

## Measured operating points

The repository's [doc/specs.md](https://github.com/bitaxeorg/bitaxeBIRDS/blob/pico/doc/specs.md) lists measured operating points for the BZM2 chain:

| Temp (C) | Voltage (V) | Frequency (GHz) | Hashrate (TH/s) | Current (Amp) | Power (Watt) | Efficiency (J/TH) |
|----------|-------------|-----------------|-----------------|---------------|--------------|-------------------|
| 48 | 0.680 | 0.60 | 0.187 | 7.3 | 5.0 | 26.5 |
| 48 | 0.680 | 0.65 | 0.203 | 7.9 | 5.4 | 26.5 |
| 50 | 0.680 | 0.70 | 0.219 | 8.5 | 5.8 | 26.4 |
| 50 | 0.680 | 0.75 | 0.235 | 9.1 | 6.2 | 26.3 |
| 52 | 0.680 | 0.80 | 0.250 | 9.7 | 6.6 | 26.4 |
| 52 | 0.680 | 0.85 | 0.264 | 10.3 | 7.0 | 26.5 |
| 60 | 0.680 | 0.90 | 0.280 | 11.0 | 7.5 | 26.7 |
| 55 | 0.690 | 0.95 | 0.295 | 11.6 | 8.0 | 27.1 |
| 72 | 0.680 | 1.00 | 0.307 | 12.6 | 8.6 | 27.9 |
| 75 | 0.690 | 1.05 | 0.326 | 13.6 | 9.4 | 28.8 |
| 67 | 0.700 | 1.10 | 0.344 | 14.2 | 9.9 | 28.9 |
| 70 | 0.7 | 1.15 | 0.357 | 14.8 | 10.36 | 29.02 |
| 70 | 0.71 | 1.2 | 0.375 | 15.7 | 11.15 | 29.73 |
| 72 | 0.710 | 1.25 | 0.387 | 16.3 | 11.6 | 29.9 |
| 80 | 0.710 | 1.30 | 0.402 | 17.3 | 12.3 | 30.6 |
| 72 | 0.730 | 1.35 | 0.422 | 17.8 | 13.0 | 30.8 |
| 77 | 0.730 | 1.40 | 0.437 | 18.8 | 13.7 | 31.4 |
| 85 | 0.740 | 1.50 | 0.465 | 20.6 | 15.2 | 32.8 |
| 77 | 0.750 | 1.55 | 0.472 | 21.1 | 15.8 | 33.5 |
| 77 | 0.760 | 1.60 | 0.491 | 21.9 | 16.64 | 33.89 |
| 75 | 0.770 | 1.65 | 0.507 | 22.8 | 17.56 | 34.64 |
| 75 | 0.780 | 1.70 | 0.526 | 23.7 | 18.49 | 35.15 |
| 75 | 0.790 | 1.75 | 0.544 | 24.9 | 19.67 | 36.16 |
| 70 | 0.800 | 1.80 | 0.557 | 25.7 | 20.56 | 36.91 |
| 75 | 0.810 | 1.85 | 0.577 | 27.1 | 21.95 | 38.04 |

:::caution[Documentation in progress]
This page is not written yet. Help us complete the wiki by using the "Edit page" button at the end of the page 👇 or by contributing to the [repository](https://github.com/bitaxeorg/bitaxeBIRDS).
:::