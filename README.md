# Wedding Invitation — static site

Pure HTML + CSS + vanilla JS. No build step, no backend, relative paths only.

```
index.html          page structure + share-preview (Open Graph / Twitter) meta tags
styles.css          design tokens (:root), layout, animations
script.js           CONFIG block (top) + behaviour
assets/
  images/           couple, divider, band, medallion, favicon, og-image.png
  audio/            background music
```

## 1. Preview locally

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```
(Opening `index.html` directly also works, except the embedded map needs http/https.)

## 2. Customize — 5 minutes

| What | Where |
|---|---|
| Names, parents, wording, date/time, venue, coordinates, RSVP contacts, music, animation style | `CONFIG` block at the top of **`script.js`** |
| Colours | `:root` in **`styles.css`** (`--paper`, `--ink`, `--purple`, `--champ` …) |
| Fonts | `<link>` in `index.html` + `--font-*` variables in `styles.css` |
| Link-preview title/description/image/URL | `<head>` of **`index.html`** (crawlers don't run JS) |

**Date & countdown** — `dateTimeISO: "2027-06-12T16:30:00+05:30"`. Include the venue's UTC offset; the day name, month and "12th" suffix are computed automatically. The same value drives the countdown and the *Add to calendar* buttons (Google link + `.ics` download).

**Venue / map** — set `venueLat` / `venueLng` (right-click a place in Google Maps → click the coordinates to copy). The embed and *Get Directions* link are built from them. Use `mapEmbedURL` / `mapLinkURL` to override.

**RSVP** — there is no server. The form opens a pre-filled WhatsApp message (`rsvpWhatsApp`, digits only with country code) and/or an email (`rsvpEmail`). Set either to `""` to disable it.

**Photos / media** — replace files in `assets/images/` (keep names, or update the paths in `CONFIG`):

| File | Used for | Suggested |
|---|---|---|
| `couple-placeholder.svg` (`CONFIG.coupleImage`) | gate medallion + card | transparent PNG/WebP, ~3:4, ≤ 300 KB |
| `procession-band.svg` | marching strip on the card | seamless horizontal tile |
| `mandala-medallion.svg` | rotating ring on the gate | square, transparent |
| `og-image.png` | WhatsApp/social preview | 1200 × 630 |
| `CONFIG.heroVideo` | optional looping MP4 instead of the image | muted, < 1 MB |

**Music** — drop an MP3 in `assets/audio/` and set `musicFile`. Use music you have the rights to. The built-in loop is a small synthesized placeholder. `""` hides the button.

**Gate wording** — `CONFIG.si` holds the splash-screen texts (Sinhala by default; an English alternative is commented below it).

## 3. Deploy

* **GitHub Pages** — push to a repo → Settings → Pages → deploy from branch `main` / root.
* **Cloudflare Pages** — connect the repo (build command: none, output directory: `/`) or drag-and-drop the folder.

After deploying, update `og:url`, `og:image`, and `twitter:image` in `index.html` to your real absolute URLs. WhatsApp caches previews — re-test with a new `?v=2` on the link if you change them.

## 4. Features

Welcome gate with enter button · rotating light rays · falling petals (canvas) · marching decorative bands · shimmering script names · scroll reveals (`IntersectionObserver`) · side-dot scrollspy · live countdown · add-to-calendar · map embed + directions · RSVP via WhatsApp/email with honeypot · music toggle (starts on the enter tap) · `prefers-reduced-motion` support (all motion, rays and petals are disabled) · background tabs pause canvas/audio · print-friendly card.
# wedding-invitation-series-2
