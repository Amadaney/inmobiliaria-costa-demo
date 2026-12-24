# Costa Viva Terrenos (demo)

**Live demo / Demo en vivo: [costa-viva-demo.netlify.app](https://costa-viva-demo.netlify.app)** · Guía en español: [GUIA-ES.md](GUIA-ES.md)

A bilingual (Spanish / English) website for a **fictional** real-estate agency that sells beach lots and houses on the coast of Manabí, Ecuador. It is built for buyers in Ecuador and for foreign buyers who want to buy from abroad.

> **Demo project by Linda Liu.** The brand, properties, prices, phone number and email are all fictional. The photos are free-licensed stand-ins (credits below).

## Screenshots

| Desktop | Mobile |
|---|---|
| ![Home page on desktop](docs/screenshots/escritorio.jpg) | ![Home page on mobile](docs/screenshots/celular.jpg) |

Before and after the December 2026 redesign: [`docs/antes`](docs/antes) and [`docs/despues`](docs/despues). Design notes, in Spanish: [`DESIGN.md`](DESIGN.md).

## What it does

- **Two languages:** Spanish at `/`, English at `/en/`, with `hreflang` links between them.
- **10 properties in one JSON file** (`src/data/properties.json`): lots and houses in five coastal towns.
- **"Walk inland" hero:** a native range slider over an aerial shoreline. Each stop is a property, from 30 m to 2.5 km from the sea, with metres, steps and minutes on foot.
- **Sketch map of the coast** that filters by town, plus filters by type, price and distance to the sea. The result count is announced to screen readers.
- **Detail modal** for each property: photo gallery, key facts (m², bedrooms, distance to the beach, utilities), a **video tour slot**, a sketch map with a link to OpenStreetMap and a **WhatsApp button** with a pre-filled message.
- Shareable links: `/#casa-roca-puerto-cayo` opens that property directly.
- Buying process told as a four-clause deed, a year on the coast month by month, FAQ (including "Can I buy from abroad?") and a contact form that opens WhatsApp with the message ready.
- **SEO:** title, description, canonical, Open Graph image, and JSON-LD (`RealEstateAgent`, an `ItemList` of `RealEstateListing` items with a USD `Offer`, and `FAQPage`).

## Run it

Requires Node 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
npm test         # filters, steps, map, photo credits, WhatsApp messages
```

## Tech choices

- **Astro 7** (static output) + **plain CSS** + **a little vanilla JavaScript**. Same stack as my portfolio. No React, no Tailwind.
- **No runtime libraries;** the only extra packages are the two self-hosted fonts. Image resizing and WebP conversion use Astro's built-in `astro:assets` (it ships with `sharp`).
- **Modal = native `<dialog>`** with `showModal()`: the browser traps focus inside and closes it with Esc. When it closes, focus goes back to the card that opened it.
- **Property details live in `<template>` tags.** They are rendered as normal HTML at build time (good for SEO and no client-side templating), and the browser only loads their photos when one is opened.
- **Video "facade":** each property can have a YouTube ID in the JSON (`"video"`). The page shows a photo with a play button and only loads `youtube-nocookie.com` after a click, so the modal stays fast and no third-party cookies load up front. All demo properties have `"video": null`, which shows a "video coming soon, ask on WhatsApp" placeholder, because I did not want to embed someone else's video.
- **Map:** an SVG drawn at build time from the towns' coordinates. No iframe, no API key, and the towns are plain radio buttons.
- **Content Security Policy** in `netlify.toml`: own files only, plus `youtube-nocookie.com` for video tours.
- **Accessibility:** skip link, visible focus ring, one real link per card, labelled form fields, `<details>` for the FAQ, 44px+ tap targets, `prefers-reduced-motion` turns every animation off.

## Design decisions

1. **One question leads the page:** "how far is it from the sea?" The hero, the cards and the filters all answer it.
2. **Colours come from the place:** Pacific teal, wet sand, foam, and flamboyán orange for actions.
3. **Young Serif** for titles (sturdy, like a painted boat name) and **Instrument Sans** for text.
4. Motion happens once: the tide pulls back, the stamp lands on the deed, the year draws itself. With reduced motion everything is still.

## Photo credits

Photos come from Wikimedia Commons (CC BY, CC BY-SA or public domain) and Pexels. They are **stand-ins**: some show other beaches, none is a real listing, and the hero photo is mirrored so the sea lies to the west, as in Manabí. Author, licence and source for each one: [`credits.json`](src/assets/photos/credits.json) and the `/creditos/` page.

## What I'd improve next

- Replace the stand-in photos with the agency's own photos and a real drone **video tour** per property (I edit these videos, so this is the natural next step).
- A separate page per property (`/propiedad/<id>`) for better SEO and nicer link previews.
- Load the properties from a simple CMS or a Google Sheet so the agency can edit them without touching code.
- Filters stored in the URL (`?type=land&max=50000`) so a filtered list can be shared.
- Add a sitemap.
- Real contact details, domain and analytics before going live.
