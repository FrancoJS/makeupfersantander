# Fer Santander · Makeup & Hair

Public website for Fer Santander, a makeup and hair artist. Visitors can browse looks and prices,
reviews, monthly availability and past work, then book through WhatsApp.

Live (GitHub Pages): https://francojs.github.io/makeupfersantander/

## Structure

npm workspaces monorepo:

```
apps/
  web/                 Astro static site (the public page)
    src/data/site.ts   all content: services, reviews, colors, location, availability, gallery…
    src/assets/fonts/  self-hosted web fonts (SIL OFL 1.1, see OFL.txt)
    src/components/    one component per page section
    src/styles/        global styles
    public/            static files served as-is (put real photos in public/media/)
design/                design mockups (08-tipografia.html is the final reference)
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
brand colors (rendered as CSS custom properties), the service area (`location`), hero slides,
gallery items and availability. It is a plain serializable object so it can later come from an API.

- Real photos and videos: drop files in `apps/web/public/media/` and set `src: 'media/<file>'` on the
  media item (looks) or gallery item (`{ tag, title, type, src, poster? }`). Items without `src` show
  a gradient placeholder. Tiles open the photo viewer, which shows the real `<img>`/`<video>`.
  Direct links: `#ver=looks-novia-2` (look id + position) or `#ver=trabajos-3` (gallery position).
- Gallery: filters and counts come from the items; empty categories are hidden; "Ver más" loads
  `pageSize` (10) at a time; with no items an empty state links to Instagram. The 48 current items
  are placeholders generated in `site.ts` — replace them with the real list.
- Reviews: shown as a carousel (3 / 2 / 1 visible); the controls hide when all reviews fit.
- Availability: the calendar shows the visitor's current month plus `monthsAhead` (default 2),
  computed in the browser from today's date. Busy days are keyed by month (`'2027-01': [2, 8]`);
  a month without an entry shows every working day as free. Sunday is the weekly day off.
- WhatsApp number: set `artist.whatsapp` (digits, international format). Empty means links open
  WhatsApp without a recipient.
- Search engines: `indexable: false` adds `noindex, nofollow`. Switch it to `true` once the real
  content is in.

## Fonts

Cormorant Garamond (headings, buttons) and Pinyon Script (only the hero accent word and the
"Hola, soy Fernanda" heading) are self-hosted from `apps/web/src/assets/fonts/` — no Google Fonts
request at runtime. Both are SIL Open Font License fonts from Google Fonts; see
`apps/web/src/assets/fonts/OFL.txt`.

## Design views

The tablet and mobile design views are generated from the mockups:

```sh
python3 design/pagina-publica/_build-views.py
```
