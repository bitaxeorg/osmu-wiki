---
title: About the Bitaxe GT Touch
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/BAP-GT-TOUCH
---

The Bitaxe GT Touch is a sophisticated touchscreen display addon for Bitaxe miners, featuring a 4.3-inch ST7262 RGB LCD with GT911 capacitive touch controller. This is the **first official addon** to utilize the [Bitaxe Accessory Port (BAP)](/bitaxe/bap) for seamless integration with Bitaxe hardware. This repository holds the ESP firmware for the display and is licensed under GPL-3.0.

The related [Turbo Touch](/turbotouch/about) project is an open hardware ESP32-S3 board driving a 4.3" ST7262/GT911 capacitive touch display for the Bitaxe BAP.

## Key features

- **4.3" High-Resolution Display**: 800x480 RGB LCD with ST7262 controller
- **Capacitive Touch Interface**: GT911 multi-touch controller for intuitive navigation
- **BAP Integration**: First-class support for the Bitaxe Accessory Port protocol
- **Real-time Mining Dashboard**: Live hashrate, temperature, power consumption monitoring
- **Advanced Brightness Control**: PWM-based backlight with TPS61161 driver (0-100% range)
- **WiFi Configuration**: Touch-friendly network setup interface
- **Settings Management**: Hardware configuration, display preferences, mining parameters
- **Smooth UI**: LVGL-powered interface with custom fonts and graphics
- **Power Efficient**: Optimized for continuous operation with mining hardware

## Hardware

### Display module

- **LCD Controller**: ST72621 (RGB 16-bit interface)
- **Touch Controller**: GT911 (I2C capacitive touch)
- **Resolution**: 800x480 pixels
- **Size**: 4.3 inches diagonal
- **Color Depth**: 16-bit RGB565
- **Backlight**: PWM-controlled via TPS61161 driver
- **Viewing Angle**: 170° (H) / 170° (V)

### Microcontroller

- **Chip**: ESP32-S3R8 (8MB PSRAM)
- **CPU**: Dual-core Xtensa LX7 @ 240MHz
- **Flash**: 8MB
- **RAM**: 512KB + 8MB PSRAM
- **WiFi**: 802.11 b/g/n 2.4GHz

### Pin configuration

RGB LCD interface (ST7262):

```text
Data Pins:    GPIO14, GPIO38, GPIO18, GPIO17, GPIO10, GPIO39,
              GPIO0, GPIO45, GPIO48, GPIO47, GPIO21, GPIO1,
              GPIO2, GPIO42, GPIO41, GPIO40
Control Pins: PCLK(GPIO7), HSYNC(GPIO46), VSYNC(GPIO3), DE(GPIO5)
Power:        DISP_EN(GPIO12), BL_PWM(GPIO15)
Reset:        RST(GPIO13)
```

Touch interface (GT911):

```text
I2C:          SDA(GPIO8), SCL(GPIO9)
I2C Speed:    400kHz
Address:      0x5D (default)
```

BAP communication runs over a standard ESP32-S3 UART (configured in `bap_uart.h`) using the BAP protocol.

## User interface

- **Main dashboard**: current hashrate with trend indicators, ASIC and ambient temperature, power consumption, pool status, hardware info (model, ASIC type, fan speed) and touch-friendly navigation cards
- **Settings**: brightness control, manual backlight power, optional daily on/off schedule, mining parameters (frequency, voltage, fan control), network config, hardware control (ASIC voltage, automatic fan control) and system info
- **WiFi setup**: network scanning, on-screen keyboard for credentials, connection status and signal strength
- **Night mode**: reduced brightness and eye-friendly colors

## BAP protocol integration

The firmware implements the complete BAP protocol stack (`bap_protocol`, `bap_client`, `bap_parser`, `bap_uart`):

```c
// Subscription to real-time data
bap_client_subscribe("hashRate");
bap_client_subscribe("temperature");
bap_client_subscribe("power");
// Configuration commands
bap_client_send_frequency_setting(500.0);  // Set frequency in MHz
bap_client_send_fan_speed(75);             // Set fan speed (0-100%)
bap_client_send_asic_voltage(1200);        // Set ASIC voltage in mV
// Network configuration
bap_client_send_ssid("MyNetwork");
bap_client_send_password("MyPassword");
// System requests
bap_client_request("systemInfo");
bap_client_request("poolInfo");
```

## Getting started

Prerequisites: [ESP-IDF 5.4.1](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/), a compatible Bitaxe model with BAP support, and the assembled GT-Touch display module.

```bash
git clone https://github.com/bitaxeorg/BAP-GT-TOUCH.git
cd BAP-GT-TOUCH
idf.py set-target esp32s3
idf.py menuconfig   # Example Configuration: display and touch settings
idf.py build flash monitor
```

On first boot the device shows a loading screen followed by the main dashboard.