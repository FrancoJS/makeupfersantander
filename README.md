# Fer Santander · Makeup & Hair

Public website for Fer Santander, a makeup and hair artist. Visitors can browse looks and prices,
reviews, monthly availability and past work, then book through WhatsApp.

Live (GitHub Pages): https://francojs.github.io/makeupfersantander/

## Structure

npm workspaces monorepo:

```
apps/
  web/                 Astro static site (the public page)
    src/data/site.ts   all content: services, reviews, colors, availability, gallery…
    src/components/    one component per page section
    src/styles/        global styles
    public/            static files served as-is (put real photos in public/media/)
design/                approved design mockups (07-paleta-ajustada.html is the reference)
odd/                   specs and task tracking
```

Admin panel, API and shared packages (`apps/admin`, `apps/api`, `packages/shared`) are planned for later.

## Development

Requires Node.js 22.23.4 or newer (Astro 7 requirement).

```sh
npm install
npm run dev       # http://localhost:4321/makeupfersantander/
npm run build     # outputs apps/web/dist
npm run preview   # serves the built site
```

## Editing content

All page content lives in `apps/web/src/data/site.ts` — text, prices, reviews and their source,
brand colors (rendered as CSS custom properties), hero slides, gallery items and availability
(busy days per month; Sunday is the weekly day off). It is a plain serializable object so it can
later come from an API.

- Real photos: drop files in `apps/web/public/media/` and set `src: 'media/<file>'` on the media item.
  Items without `src` show a gradient placeholder.
- WhatsApp number: set `artist.whatsapp` (digits, international format). Empty means links open
  WhatsApp without a recipient.
- Search engines: `indexable: false` adds `noindex, nofollow`. Switch it to `true` once the real
  content is in.

## Design views

The tablet and mobile design views are generated from the mockups:

```sh
python3 design/pagina-publica/_build-views.py
```
