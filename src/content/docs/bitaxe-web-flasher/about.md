---
title: About the Bitaxe Web Flasher
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxe-web-flasher
---

The Bitaxe Web Flasher is the open-source tool that provides you an easy solution to flash a factory file to your device. It is licensed under GPL-3.0.

## Flashing process

Simply connect your device, select the model and board version and click on flash. See the [flashing guide](/bitaxe-web-flasher/flashing) for the step-by-step.

## Supported devices

The flasher carries a device list with the firmware for each board, pulled from the devices' repositories (the [ESP-Miner](https://github.com/bitaxeorg/ESP-Miner) releases for the Bitaxe models):

- Bitaxe Max (BM1397), Ultra (BM1366), Supra (BM1368), Gamma (BM1370), Gamma Duo (BM1370), UltraHex (BM1366), SupraHex (BM1368), Gamma Turbo (BM1370), Naja Duo (BM1373) and GammaHex (BM1370)
- NerdNOS and BitForge Nano

## Recent releases

- **v1.0.2** — flash from a GitHub release; added firmware v2.9.0
- **v1.0.1** — new languages, and the flasher keeps the current configuration
- **v1.0.0** — version selector and centralized data maintenance

Releases live on the [GitHub releases page](https://github.com/bitaxeorg/bitaxe-web-flasher/releases).

## Development / run locally

You can use Docker for compiling the application and to run it locally:

```bash
# build the image
docker build . -f Dockerfile -t bitaxe-web-flasher

# run the container
docker run --rm -d -p 3000:3000 bitaxe-web-flasher
```

and access it by `http://localhost:3000`.

The app is a Next.js application built as a static export, translated into several languages, with a dark/light theme toggle.