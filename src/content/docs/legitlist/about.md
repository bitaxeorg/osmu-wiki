---
title: Verified Sellers & Manufacturers
discordChannel: https://discord.gg/osmu
githubRepo: https://github.com/bitaxeorg/legitlist
---

Open-source hardware deserves open-source trust. The bitaxeorg community keeps two public, community-reviewed lists of who is selling genuine hardware — transparently, on the record, and powered by the people who actually use it. No backroom deals. No paid placements. Just miners vouching for miners.

- **Vendor list:** [legitlist](https://github.com/bitaxeorg/legitlist) — "the community-verified list of trusted Bitaxe vendors", and the bitaxe.org sellers list. Licensed AGPL-3.0.
- **Manufacturer list:** [legitmflist](https://github.com/bitaxeorg/legitmflist) — "a community-maintained list of trusted Bitaxe manufacturers", the backend for the manufacturer list on bitaxe.org. Licensed MIT.

## How it works

```text
Vendor/Manufacturer submits PR → Community reviews → Maintainers merge → Listed on site
```

That's it. No forms, no emails, no waiting in a queue. Fork the repo, add your files, open a PR. The conversation happens right there. The lists are not pay-to-play directories: final inclusion is always at maintainer discretion and based on community trust, listing quality, and alignment with the Bitaxe open-source ecosystem. Only entries marked as active are displayed on the site.

## For vendors

See a vendor that shouldn't be listed? Something off? Every report is reviewed, and every removal is transparent — report vendors through the [issue tracker](https://github.com/bitaxeorg/legitlist/issues/new/choose).

Each vendor is two files:

| File | What |
|---|---|
| `vendors/{slug}.json` | Your shop info — name, website, region, socials (logo is inferred from `slug`) |
| `logos/{slug}.{ext}` | Your logo — square 400×400px recommended, max 200 KB (png, jpg, webp) |

For the step-by-step path, follow the [Vendor Guide](https://github.com/bitaxeorg/legitlist/blob/main/VENDOR_GUIDE.md). `vendors/_example.json` is the raw template. Supported social fields: `x`, `instagram`, `youtube`, `tiktok`, `nostr`.

Open PRs have a timeline of two weeks to fulfill change requests, otherwise they will be closed and need to be reopened.

## For manufacturers

The Manufacturer List is not a commercial directory and it is not an endorsement you can buy. Good listings make it easy to verify who you are, how to contact you, and how your work fits the Bitaxe open-source ecosystem.

Each manufacturer is two files:

| File | What |
|---|---|
| `manufacturers/{slug}.json` | Card data — `name`, `contactUrl`, `region`, `country`, and `active` status |
| `logos/{slug}.{ext}` | Logo — square 400×400px recommended, max 200 KB (png, jpg, webp) |

`contactUrl` powers the Contact button on the manufacturer card: use the best public link for reaching you — your website, contact page, form, or official profile. See the [Manufacturer Guide](https://github.com/bitaxeorg/legitmflist/blob/main/MANUFACTURER_GUIDE.md) and open your PR; `manufacturers/_example.json` is the raw template.

## Regions

Entries are tagged by region so miners can find local sellers and manufacturers:

`Europe` · `North America` · `South America` · `Asia Pacific` · `Middle East` · `Africa` · `India`

## Questions?

Jump into the [OSMU Discord](https://discord.gg/osmu) — the maintainers are in the Bitaxe channels.