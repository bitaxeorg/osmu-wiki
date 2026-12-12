---
title: Bonanza Bridge Firmware
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bonanza-bridge-fw
---

bonanza-bridge-fw is RP2040 passthrough firmware for communicating with ASICs and board peripherals from an ESP32-S3. The ASIC UART has been moved to PIO1 to support 9-bit serial frames for the Intel BZM2 ASIC. The firmware targets the [bitaxeBonanza-1002x](https://github.com/bitaxeorg/bitaxeBonanza/tree/1002x) revision and is licensed under GPL-3.0.

The local output interlock, host responsibilities, failure behavior, and hardware limitations are documented in [docs/safety-interlock.md](https://github.com/bitaxeorg/bonanza-bridge-fw/blob/main/docs/safety-interlock.md) in the repository.

## Serial interfaces

The firmware exposes two hardware UART interfaces to the ESP32-S3 and one PIO-based 9-bit UART to the ASIC. USB serial is not used by this firmware.

| Interface | RP2040 peripheral | RP2040 pins | Format | Baudrate | Purpose |
|-----------|-------------------|-------------|--------|----------|---------|
| Control Serial | UART0 | TX: GPIO0, RX: GPIO1 | 8N1 | 115200 | Fan control and board control commands |
| Data Serial | UART1 | TX: GPIO4, RX: GPIO5 | 8N1 | 2000000 | ESP32-S3-side BIRDS-compatible data stream |
| ASIC Serial | PIO1 | TX: GPIO8, RX: GPIO9 | 9N1 | 5000000 | BZM2 ASIC-side data stream |

## Data serial

- Uses RP2040 UART1 on GPIO4/GPIO5 — 8N1 on the ESP32-S3 side and 9N1 on the BZM2 ASIC side.
- ESP-to-ASIC data is passed through as 9-bit words. ASIC-to-ESP data forwards the low eight response bits as raw bytes, matching the BIRDS receive path.
- Each direction runs in an independent async task. Paced DMA drains ASIC RX continuously into a naturally aligned 1024-word memory ring, so executor, interrupt, ESP command, or UART drain latency cannot stall the eight-entry PIO RX FIFO.
- The ASIC side remains fixed at 5000000 baud. The ESP link uses 2000000 baud, providing more than twelve times the measured raw receive payload budget while improving board-level signal margin.

**ESP32-to-ASIC 9-bit data encoding:** data sent from the ESP32-S3 to the ASIC is encoded as pairs of bytes — the first byte carries the lower 8 bits of the 9-bit word, the second byte carries bit 8 (only the LSB is used):

- To send `0x155` (binary `1_01010101`): send bytes `[0x55, 0x01]`
- To send `0x0AA` (binary `0_10101010`): send bytes `[0xAA, 0x00]`

## Control serial

- Uses RP2040 UART0 on GPIO0/GPIO1, format 8N1, fixed baudrate of 115200.
- Command pages: System `0x00`, GPIO `0x06`, Fan `0x09`.

Packet format:

| 0 | 1 | 2 | 3 | 4 | 5 | 6... |
|---|---|---|---|---|---|------|
| LEN LO | LEN HI | ID | BUS | PAGE | CMD | DATA |

The length field is the number of bytes of the whole packet; the command ID is echoed in the response, which is also length-prefixed.

## Developing

Install Rust, then the RP2040 target and the tooling:

```shell
rustup target add thumbv6m-none-eabi

cargo install probe-rs-tools --locked
cargo install elf2uf2-rs --locked
cargo install cargo-binutils
```

Run the host-visible policy and protocol unit tests explicitly, because the repository's default Cargo target is the RP2040:

```shell
cargo test --lib --target x86_64-unknown-linux-gnu
```

Build and flash (SWD):

```shell
cargo build --release
cargo flash --release --chip RP2040
```

Or convert and deploy the UF2 image to a mounted RP2040:

```shell
elf2uf2-rs -d target/thumbv6m-none-eabi/release/bonanza-bridge-fw
```

For SWD-based development and debugging, `cargo run --release` builds, programs, and attaches to the device with RTT. To erase all flash memory: `probe-rs erase --chip RP2040 --allow-erase-all`. A raw image for ESP-Miner's HTTP bridge updater can be produced with:

```shell
arm-none-eabi-objcopy -O binary \
  target/thumbv6m-none-eabi/release/bonanza-bridge-fw \
  bonanza-bridge-fw.bin
```