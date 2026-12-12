import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import tailwindv4 from "@tailwindcss/vite";
import svelte from "@astrojs/svelte";
import links from "./links";
import rehypeWrapTables from "./src/plugins/rehype-wrap-tables.mjs";

// https://astro.build/config
export default defineConfig({
  // Enables the sitemap Starlight ships with, and canonical URLs on every page.
  site: "https://osmu.wiki",
  integrations: [
    starlight({
      title: "Wiki",
      logo: {
        // Two variants so the wordmark keeps its contrast in both themes: the brand
        // purple is too dark to read against the near-black dark-mode header.
        light: "./src/assets/osmu-logo.svg",
        dark: "./src/assets/osmu-logo-dark.svg",
        replacesTitle: false,
      },
      social: [
        {
          label: "Discord",
          href: links.discordInvite,
          icon: "discord",
        },
      ],
      editLink: {
        baseUrl: links.gitEditBase,
      },
      sidebar: [
        {
          label: "OSMU",
          items: [
            {
              label: "About",
              link: "/osmu/about",
            },
          ],
        },
        {
          label: "Bitaxe",
          items: [
            {
              label: "Overview",
              link: "/bitaxe/about",
            },
            {
              label: "100 / Max",
              link: "/bitaxe/100",
            },
            {
              label: "200 / Ultra",
              link: "/bitaxe/200",
            },
            {
              label: "300 / Hex",
              link: "/bitaxe/300",
            },
            {
              label: "400 / Supra",
              link: "/bitaxe/400",
            },
            {
              label: "600 / Gamma",
              link: "/bitaxe/600",
            },
            {
              label: "650 / Gamma Duo",
              link: "/bitaxe/650",
            },
            {
              label: "801 / Gamma Turbo",
              link: "/bitaxe/801",
            },
            {
              label: "API",
              link: "/bitaxe/api",
            },
            {
              label: "BAP",
              link: "/bitaxe/bap",
            },
          ],
        },
        {
          label: "BitForge",
          items: [
            {
              label: "BitForge",
              link: "/bitforge/bitforge",
            },
          ],
        },
        {
          label: "Bitaxe Accessories",
          items: [
            {
              label: "BitHalo",
              link: "/bitaxe/bithalo",
            },
          ],
        },
        {
          label: "Nerdminer",
          items: [
            {
              label: "Nerdminer",
              link: "/nerdminer/about",
            },
            {
              label: "NerdNOS",
              link: "/nerdnos/about",
            },
            {
              label: "NerdAxe",
              link: "/nerdaxe/about",
            },
            {
              label: "NerdQAxe+",
              link: "/nerdqaxeplus/about",
            },
            {
              label: "NerdQAxe++",
              link: "/nerdqaxeplusplus/about",
            },
          ],
        },
        {
          label: "Public Pool",
          items: [
            {
              label: "Overview",
              link: "/public-pool/about",
            },
          ],
        },
        {
          label: "AxeOS",
          items: [
            {
              label: "Overview",
              link: "/axeos/about",
            },
            {
              label: "Install onto BitAxe",
              link: "/axeos/install-onto-bitaxe",
            },
            {
              label: "Build from Source",
              link: "/axeos/compile",
            },
          ],
        },
        {
          label: "Bitcrane",
          items: [
            {
              label: "Overview",
              link: "/bitcrane/about",
            },
          ],
        },
        {
          label: "Piaxe",
          items: [
            {
              label: "Overview",
              link: "/piaxe/about",
            },
            {
              label: "Assemble Piaxe",
              link: "/piaxe/assembly",
            },
            {
              label: "Building Piaxe",
              link: "/piaxe/building",
            },
          ],
        },
        {
          label: "Qaxe",
          items: [
            {
              label: "Overview",
              link: "/qaxe/about",
            },
            {
              label: "Assembly",
              link: "/qaxe/assembly",
            },
            {
              label: "Installation",
              link: "/qaxe/installation",
            },
          ],
        },
        {
          label: "Antsniffer",
          items: [
            {
              label: "Overview",
              link: "/antsniffer/about",
            },
          ],
        },
        {
          label: "OSMU Lab",
          items: [
            {
              label: "Overview",
              link: "/osmu-lab/about",
            },
            {
              label: "BM1397",
              link: "/osmu-lab/bm1397",
            },
            {
              label: "BM1366",
              link: "/osmu-lab/bm1366",
            },
            {
              label: "BM1368",
              link: "/osmu-lab/bm1368",
            },
            {
              label: "BM1370",
              link: "/osmu-lab/bm1370",
            },
          ],
        },
        {
          label: "Tips & Tricks",
          items: [
            {
              label: "Building PCBs",
              link: "/tips/building-pcbs",
            },
            {
              label: "Assembly",
              link: "/tips/assembly",
            },
            {
              label: "FAQ",
              link: "/tips/faq",
            },
          ],
        },
        {
          label: "Bonanza",
          items: [
            {
              label: "Overview",
              link: "/bitaxebonanza/about",
            },
            {
              label: "Display",
              link: "/bitaxebonanza/display",
            },
            {
              label: "Bridge Firmware",
              link: "/bitaxebonanza/bridge",
            },
          ],
        },
        {
          label: "Naja",
          items: [
            {
              label: "Overview",
              link: "/naja/about",
            },
          ],
        },
        {
          label: "Ava",
          items: [
            {
              label: "Overview",
              link: "/ava/about",
            },
          ],
        },
        {
          label: "Gamma Hex",
          items: [
            {
              label: "Overview",
              link: "/bitaxegammahex/about",
            },
          ],
        },
        {
          label: "BIRDS",
          items: [
            {
              label: "Overview",
              link: "/birds/about",
            },
          ],
        },
        {
          label: "Proto",
          items: [
            {
              label: "Overview",
              link: "/bitaxeproto/about",
            },
          ],
        },
        {
          label: "Turbo Touch",
          items: [
            {
              label: "Overview",
              link: "/turbotouch/about",
            },
          ],
        },
        {
          label: "ESP-Miner-rs",
          items: [
            {
              label: "Overview",
              link: "/esp-miner-rs/about",
            },
            {
              label: "Build & Flash",
              link: "/esp-miner-rs/build",
            },
          ],
        },
        {
          label: "Firmware & Tools",
          items: [
            {
              label: "Bitaxe Emulator",
              link: "/bitaxe-emu-rs/about",
            },
            {
              label: "bitaxe-raw",
              link: "/bitaxe-raw/about",
            },
            {
              label: "GT-Touch Firmware",
              link: "/bap-gt-touch/about",
            },
            {
              label: "Web Flasher",
              link: "/bitaxe-web-flasher/about",
            },
            {
              label: "Flashing Guide",
              link: "/bitaxe-web-flasher/flashing",
            },
          ],
        },
        {
          label: "Community",
          items: [
            {
              label: "Verified Sellers & Manufacturers",
              link: "/legitlist/about",
            },
            {
              label: "Miner Directory",
              link: "/open-source-miners/about",
            },
          ],
        },
      ],
      customCss: ["./src/tailwind.css"],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
      },
    }),
    svelte(),
  ],
  markdown: {
    rehypePlugins: [rehypeWrapTables],
  },
  vite: {
    plugins: [tailwindv4()],
  },
});
