# Costa Viva Terrenos (demo)

**🔗 Live demo / Demo en vivo: [costa-viva-demo.netlify.app](https://costa-viva-demo.netlify.app)** · Guía en español: [GUIA-ES.md](GUIA-ES.md)

<p align="center">
  <a href="https://costa-viva-demo.netlify.app"><img src="docs/preview-desktop.png" width="76%" alt="Costa Viva Terrenos: desktop view"></a>
  <a href="https://costa-viva-demo.netlify.app"><img src="docs/preview-mobile.png" width="22%" alt="Costa Viva Terrenos: mobile view"></a>
</p>

A bilingual (Spanish / English) website for a **fictional** real-estate agency that sells beach lots and houses on the coast of Manabí, Ecuador. It is built for buyers in Ecuador and for foreign buyers who want to buy from abroad.

> **Demo project by Linda Liu.** The brand, properties, prices, testimonials, phone number and email are all fictional. The photos are free-licensed stand-ins from Wikimedia Commons (credits below).

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Property list with filters](docs/screenshots/desktop-listing.jpg) | ![Property detail on mobile](docs/screenshots/mobile-detail.jpg) |
| ![Property detail modal](docs/screenshots/desktop-detail.jpg) | |

## What it does

- **Two languages:** Spanish at `/`, English at `/en/`, with `hreflang` links between them.
- **10 properties in one JSON file** (`src/data/properties.json`): lots and houses in five coastal towns.
- **Filters** by type, area and max price, plus **sort by price**. The result count is announced to screen readers.
- **Detail modal** for each property: photo gallery, key facts (m², bedrooms, distance to the beach, utilities), a **video tour slot**, an **OpenStreetMap** map (no API key) and a **WhatsApp button** with a pre-filled message.
- Shareable links: `/#casa-roca-puerto-cayo` opens that property directly.
- Sections: hero, featured properties, why invest in the area, how to buy in 4 steps, testimonials (clearly marked as samples), FAQ (including "Can I buy from abroad?") and a contact form that opens WhatsApp with the message ready.
- **SEO:** title, description, canonical, Open Graph image, and JSON-LD (`RealEstateAgent`, an `ItemList` of `RealEstateListing` items with a USD `Offer`, and `FAQPage`).

## Run it

Requires Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Tech choices

- **Astro 7** (static output) + **plain CSS** + **a little vanilla JavaScript**. Same stack as my portfolio. No React, no Tailwind.
- **No extra dependencies.** Image resizing and WebP conversion use Astro's built-in `astro:assets` (it ships with `sharp`).
- **Modal = native `<dialog>`** with `showModal()`: the browser traps focus inside and closes it with Esc. When it closes, focus goes back to the card that opened it.
- **Property details live in `<template>` tags.** They are rendered as normal HTML at build time (good for SEO and no client-side templating), and the browser only loads their photos when one is opened.
- **Video "facade":** each property can have a YouTube ID in the JSON (`"video"`). The page shows a photo with a play button and only loads `youtube-nocookie.com` after a click, so the modal stays fast and no third-party cookies load up front. All demo properties have `"video": null`, which shows a "video coming soon, ask on WhatsApp" placeholder, because I did not want to embed someone else's video.
- **Map:** OpenStreetMap embed, created only when a modal opens. It shows the town, not an exact plot.
- **Accessibility:** skip link, visible focus ring (orange on both light and dark backgrounds), one real link per card, labelled form fields, `<details>` for the FAQ, 44px+ tap targets, `prefers-reduced-motion` turns every animation off.

## Design decisions (palette and type)

1. **Two colours only: sand `#e6dbc7` and cobalt blue `#062b8a`.** It reads like a cyanotype or a hand-painted coastal sign: beach and deep Pacific, without the usual turquoise-and-white template look.
2. Cobalt on sand passes WCAG AA by a wide margin (about 9:1), so all text can be blue and the page still feels light.
3. Dark cobalt bands ("why invest", "contact") break up the long page and make the photos pop.
4. A small **sunset orange** is used only for the focus ring, so keyboard users always see where they are.
5. **Red Hat Display / Red Hat Text:** a calm, friendly grotesk that feels trustworthy for money and legal topics, with large, light headlines for an airy, editorial feel.

## Photo credits

All photos come from Wikimedia Commons under CC BY, CC BY-SA or public domain. They are **stand-ins**: some show other beaches (Philippines, Trinidad, Kenya…), not real listings. A real client would replace them with their own photos and drone footage. The full credit list (author, licence and source page) is in [`src/assets/photos/credits.json`](src/assets/photos/credits.json) and in the site footer.

I first planned to use Unsplash, but downloading from it was blocked in my environment, so I used Wikimedia Commons, which also has clear licences.

## What I'd improve next

- Replace the stand-in photos with the agency's own photos and a real drone **video tour** per property (I edit these videos, so this is the natural next step).
- A separate page per property (`/propiedad/<id>`) for better SEO and nicer link previews.
- Load the properties from a simple CMS or a Google Sheet so the agency can edit them without touching code.
- Filters stored in the URL (`?type=land&max=50000`) so a filtered list can be shared.
- Self-host the fonts and add a sitemap.
- Real contact details, domain and analytics before going live.
