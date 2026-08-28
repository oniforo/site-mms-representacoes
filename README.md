# MMS Representações

Institutional website built with Next.js for MMS Representações, a commercial representation company in the construction materials sector (Rio de Janeiro, Brazil).

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- React 18
- Tailwind CSS
- Archivo and IBM Plex Mono, loaded through `next/font/google`

## Project structure

```
app/
├── page.js                  # Home page (the site's single page)
├── layout.js                # Root layout, fonts, and metadata
├── globals.css              # Design tokens, focus rings, rail animation
├── utils.js                 # Helpers (phone formatting, WhatsApp and Maps links)
├── components/
│   ├── Header.js            # Sticky header with nav and the representative menu
│   ├── Hero.js              # Hero with the "linha direta" supply-chain rail
│   ├── Brands.js            # Represented factories and their product lines
│   ├── Quote.js             # Highlighted pull-quote bands
│   ├── Reps.js              # Contact board — one card per representative
│   ├── Footer.js            # Address, social links, legal, credits
│   ├── Icons.js             # Inline WhatsApp glyph (inherits currentColor)
│   └── Utils.js             # Shared building blocks (Section, Action, Stat, …)
├── data/
│   ├── data.json            # Contacts, social links, address, menu sections
│   ├── texts.json           # Copy for each home page section
│   └── brands.json          # Represented brands and their product highlights
└── images/                  # Images used internally by components

public/
├── brands/                  # Logos of represented brands
├── social/                  # Social media icons
└── pexels*.png              # Section background images

scripts/
└── generate-og-card.mjs     # Rebuilds the link preview card (`pnpm og`)
```

All of the site's text and contact content lives in `app/data/`, so updating copy, phone numbers, or brands doesn't require touching the components. The hero's factory list is derived from `brands.json`, so adding a brand updates both the catalogue and the hero.

## Design tokens

The palette is sampled from the company wordmark rather than chosen independently. Tokens are defined in `tailwind.config.js`:

| Token | Value | Use |
| --- | --- | --- |
| `brand` | `#2C3AD6` | Headings, links, the contact section field |
| `signal` | `#FD7014` | Calls to action, rail nodes, section markers |
| `ink` | `#0F1330` | Body text and dark fields |
| `paper` | `#EEF0F5` | Light ground for the catalogue |
| `line` | `#C6CBDC` | Rules and borders |
| `steel` | `#5A6178` | Secondary text |

One rule is worth knowing before editing: **`signal` never sets text on a light ground.** Orange on white and orange on `brand` both measure 2.80:1, below the 4.5:1 minimum. It is legible on `ink` (6.49:1), which is why buttons are orange with ink text rather than white text, and why the eyebrow label turns white on the indigo contact section.

## Running locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — production build
- `pnpm start` — serve the production build
- `pnpm lint` — run ESLint
- `pnpm og` — regenerate the link preview card (see below)

## Link preview card

`app/opengraph-image.png` is the 1200×630 card shown when the site is shared — most often when a representative pastes the link into a WhatsApp conversation, which makes it the first thing many buyers see.

It is generated, not hand-drawn. `scripts/generate-og-card.mjs` lays the card out in HTML, renders it in a headless Chromium already installed on the machine, and captures it through the DevTools Protocol — no dependencies, no image library. Regenerate it with:

```bash
pnpm og
```

Its content comes from `app/data/`, so the card tracks the site: the headline from `texts.json` (`og.title`), the eyebrow from `hero.eyebrow`, and the factory names from `brands.json`. **Run `pnpm og` after changing any of those**, or the card will disagree with the page.

Two constraints are deliberate and worth preserving:

- **1200×630.** Facebook and WhatsApp only use the wide card layout at 600px or more; below that they fall back to a small square thumbnail. The previous card was 500×332 and never rendered large.
- **Small file size.** The capture renders at 2x and downsamples to keep the card under ~50 kB, since oversized images can stop chat clients from fetching a preview at all.

The alt text in `app/opengraph-image.alt.txt` is written by hand — update it if the card's content changes meaningfully.

If the script can't find a browser, point it at one: `CHROME_PATH=/path/to/chrome pnpm og`.

## Package manager and deployment

The site runs at [www.mmsrepresentacoesrj.com.br](https://www.mmsrepresentacoesrj.com.br) (the apex redirects to `www`). That canonical host is also the `metadataBase` in `app/layout.js`, which is what makes the Open Graph image URL absolute — point it somewhere else and link previews break.

Deployment is on Vercel, which builds the project with **pnpm 9** — pinned by the project's creation date, not by anything in this repository:

```
Detected `pnpm-lock.yaml` 9 which may be generated by pnpm@9.x or pnpm@10.x
Using pnpm@9.x based on project creation date
```

Local development typically runs a newer pnpm. That version gap is harmless except for one specific trap, documented below.

### Do not commit `pnpm-workspace.yaml`

pnpm 10 stopped running dependency lifecycle scripts (`postinstall` and friends) by default, as a supply-chain precaution. When it meets a dependency with a blocked script, it writes a `pnpm-workspace.yaml` containing a placeholder for a human to resolve:

```yaml
allowBuilds:
  unrs-resolver: set this to true or false
```

**Committing that file breaks the Vercel build.** `allowBuilds` is a pnpm 10+ setting, and pnpm 9 has no build-script gate at all — so it reads the filename the only way it knows how, as a monorepo definition, finds no `packages:` key, and fails in about three seconds before installing anything:

```
Installing dependencies...
ERROR  packages field missing or empty
Error: Command "pnpm install" exited with 1
```

If `pnpm install` regenerates the file locally, delete it. Nothing in this project needs an install-time build script: the only dependency that asks for one is `unrs-resolver`, pulled in transitively by `eslint-config-next` and used solely for linting. Its native code ships as platform-specific optional dependencies, and its `postinstall` is only a fallback for when those fail to resolve. Denying it changes nothing — `next lint` and `next build` both pass without it.

### Why not Corepack (yet)

Corepack would fix the version gap properly, by letting the repository pin the pnpm version Vercel uses via a `packageManager` field in `package.json`. We are not adopting it yet, because Vercel's own documentation still classifies it as experimental:

> Corepack is considered experimental and therefore, breaking changes or removal may occur in any future release of Node.js.
>
> — [Configuring a Build → Corepack](https://vercel.com/docs/builds/configure-a-build#corepack)

Enabling it also means opting in through an environment variable named for its own instability, `ENABLE_EXPERIMENTAL_COREPACK=1`, set on the Vercel project rather than in this repository — so the build would depend on dashboard state that isn't visible in version control.

For a single-page site with pinned dependency versions, that trade is not worth it. pnpm 9 builds this project correctly; the only cost is that one file must stay out of git. Worth revisiting if the project ever needs a pnpm 10+ feature in CI, or once Corepack loses its experimental status.
