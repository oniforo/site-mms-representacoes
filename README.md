# MMS Representações

Institutional website built with Next.js for MMS Representações, a commercial representation company in the construction materials sector (Rio de Janeiro, Brazil).

## Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- React 18
- Tailwind CSS

## Project structure

```
app/
├── page.js                 # Home page (the site's single page)
├── layout.js                # Root layout, fonts, and metadata
├── utils.js                 # Helpers (phone formatting, opening links)
├── components/
│   ├── Header.js             # Sticky header with nav menu and WhatsApp popup
│   ├── Footer.js              # Footer with contacts, social links, and address
│   ├── Brands.js               # Grid of represented brands
│   └── Utils.js                 # Shared UI building blocks (Section, Stats, Logo, etc.)
├── data/
│   ├── data.json             # Contacts, social links, address, menu sections
│   ├── texts.json             # Copy for each home page section
│   └── brands.json             # Represented brands and their product highlights
└── images/                  # Images used internally by components (icons, placeholders)

public/
├── brands/                  # Logos of represented brands
├── social/                    # Social media icons
└── pexels*.png                # Section background images
```

All of the site's text and contact content lives in `app/data/`, so updating copy, phone numbers, or brands doesn't require touching the components.

## Running locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
