---
title: Flashing Guide
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/bitaxe-web-flasher
---

How to flash factory firmware onto your Bitaxe with the [Bitaxe Web Flasher](/bitaxe-web-flasher/about).

## Steps

1. **Connect your device** to your computer with a USB cable.
2. **Open the Web Flasher** and select the model and board version of your device (see the [supported devices](/bitaxe-web-flasher/about#supported-devices)).
3. **Click on flash** and wait for the process to finish.

That's the whole process as documented in the repository: "Simply connect your device, select the model and board version and click on flash."

## Where do I get the flasher?

The tool is open source. If there is no hosted instance reachable from your browser, build and run it locally with Docker:

```bash
# build the image
docker build . -f Dockerfile -t bitaxe-web-flasher

# run the container
docker run --rm -d -p 3000:3000 bitaxe-web-flasher
```

Then open `http://localhost:3000`. The [releases page](https://github.com/bitaxeorg/bitaxe-web-flasher/releases) also lets you flash firmware directly from a GitHub release.

:::caution[Documentation in progress]
This guide only covers what the repository documents so far. Help us complete the wiki by using the "Edit page" button at the end of the page 👇 or by contributing to the [repository](https://github.com/bitaxeorg/bitaxe-web-flasher).
:::