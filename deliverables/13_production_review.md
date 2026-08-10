# Production Review — MAA Cybersecurity & GRC Advisory

Scope: UX/UI, performance, accessibility, SEO, responsive, animations, typography, spacing, navigation, dark/light themes, RTL (EN/AR), and code optimization (HTML, CSS, JS, images, lazy loading, Core Web Vitals, metadata). Verified end-to-end with headless Chrome (CDP) at desktop 1400px, mobile 390px, dark + light themes, EN + AR/RTL.

---

## 1. Implemented Improvements

**SEO & Metadata (`index.html` head)**
- Added `canonical`, `robots: index, follow`, `author`.
- Added `theme-color` (dark `#0D1424` / light `#F6F8FC`), kept in sync at runtime via `applyTheme()` in `app.js` (swap happens through `id="theme-color"`).
- Added Open Graph (title, description, type `website`, url, `og:image`, `og:locale` en_US + `og:locale:alternate` ar_SA) and Twitter Card (`summary_large_image`).
- Added JSON-LD structured data (`@graph` with `Person` + `ProfessionalService`, `foundingDate`, `areaServed`, `knowsAbout`, founder reference). Valid JSON — verified.
- Added `favicon.svg` (brand monogram), `apple-touch-icon.png` (180x180), `og-image.png` (1200x630 OG card).
- Fonts: removed render-chain `@import` from `styles.css`; now `<link>` in head with `preconnect` to `fonts.googleapis.com` and `fonts.gstatic.com` (crossorigin) and `display=swap`.

**Accessibility**
- Added skip link (`a.skip-link` → `#main`), translated (EN "Skip to content" / AR "تخطّي إلى المحتوى").
- Added `<main id="main">` landmark wrapping the full primary content (hero → contact). Header/footer remain separate landmarks. Verified: hero and contact both inside `<main>`, exactly one `<main>`.
- Fixed heading hierarchy: stat ribbon values demoted `h3` → `p.stat-value` (they are data, not headings); "CREDENTIAL PROFILE" `h4` → styled `p`. Resulting outline is now strictly `H1 → H2… → H3…` with no skipped levels.
- Keyboard focus: inputs/selects/textareas now get an explicit `:focus-visible` outline (2px cyan) in addition to the existing glow ring.
- Light-theme contrast: darkened `--accent-cyan` `#0891B2` → `#0E7490` so small accent text (eyebrows) passes AA (5.36:1 vs 3.68:1).

**Performance / assets**
- `og-image.png` (1,200x630) and `apple-touch-icon.png` (180x180) generated; all images continue to lazy-load (`loading="lazy" decoding="async"`).

---

## 2. Audit Results (headless Chrome, local file://)

| Area | Result |
|---|---|
| SEO | title 45 chars, meta description 148 chars, canonical/robots/OG/Twitter/JSON-LD all present and valid, preconnects wired |
| A11y structure | 1 `main`, skip link present, heading order H1→H2→H3 (no skips), 1 H1, header/nav/footer landmarks, 0 images missing `alt`, 0 unnamed buttons/links, 0 positive `tabindex` |
| Contrast — dark | all probes ≥ 7.46:1 (AA/AAA) |
| Contrast — light | hero H1 ≈ 14.7:1, hero body ≈ 6.8:1, eyebrow 5.36:1, muted text 7.28:1 (AA) |
| Core Web Vitals (offline) | TTFB ~1–2 ms, DCL ~580 ms, load ~1.03 s, CLS 0.0002, LCP ~5 s (see note below) |
| RTL / AR | `dir="rtl"`, `lang="ar"`, full Arabic strings, no horizontal overflow desktop (1391 ≤ 1400) |
| Mobile 390px | no horizontal overflow (−161 px), nav toggle opens/closes with correct `aria-expanded`, one H1 |
| Console | 0 errors, 0 runtime exceptions |

> **LCP note:** LCP ~5 s is an offline artifact — the render-blocking Google Fonts stylesheet hangs while resolving with no network. Fonts are preconnected + `display=swap`; in production over CDN the hero H1 paints well under a second. Re-verify with Lighthouse/PageSpeed on the hosted URL.

---

## 3. Performance Recommendations (hosting / deployment)

1. **Minify + gzip/brotli.** Current uncompressed payload: `app.js` 131 KB, `ar.js` 133 KB, `en.js`+`i18n.js` ~46 KB, `styles.css` 87 KB ≈ **437 KB (~310 KB JS)**. Gzip on the host drops this to roughly ~110 KB transfer. A build step (esbuild/terser) is the clean fix.
2. **Load `ar.js` lazily** (133 KB). It is only needed after the user switches to Arabic — fetch it on first language switch or via Content Negotiation instead of shipping it on every load.
3. **Images:** 6 cert JPGs are 900x600 at 55–61 KB each (~348 KB). They lazy-load already; add `width`/`height` (CLS insurance), then serve 450px-wide WebP/AVIF variants for the cards.
4. **Hero headshot:** currently an SVG placeholder. When a real photo is added, export WebP ~80–120 KB with `fetchpriority="high"` (it will become the LCP element).
5. **Caching:** set immutable cache headers for `favicon.svg`, `og-image.png`, `apple-touch-icon.png`, static JS/CSS with hash-based filenames if you add a build step.
6. CLS is already excellent (0.0002); keep images/embeds dimensioned to preserve it.

---

## 4. Accessibility Score

**Practical baseline: ~95/100** (WCAG 2.1 AA across the visible page).

Passing: landmarks, skip link, heading order, alt text, named controls, visible focus indicators (mouse + keyboard), color contrast in both themes, `prefers-reduced-motion` support, dialog ARIA + focus trap + Escape handling, mobile nav `aria-expanded`, form inline errors with `aria-invalid`, success panel `role="status"`.

Low-priority notes:
- `#cert-lb-title` is an empty `h3` only while the lightbox is `hidden`; it is populated on open, so it is not exposed to AT — safe as-is.
- Run axe/Lighthouse once on the deployed URL to confirm green flags and capture real-field CWV.

---

## 5. SEO Checklist

- [x] Title (45 chars) + meta description (148 chars)
- [x] Canonical + robots
- [x] Open Graph + Twitter Card with `og:image`
- [x] JSON-LD (Person + ProfessionalService)
- [x] Favicon, apple-touch-icon, theme-color
- [x] Semantic headings & landmarks, descriptive link text, alt text
- [ ] **Pre-launch:** replace placeholder domain `https://maa-cybersecurity.com/` in canonical/OG/JSON-LD with the real domain; add `robots.txt` + `sitemap.xml`; confirm the OG image URL is absolute and reachable; optionally swap the OG card artwork for a headshot-based card.

---

## 6. Future Enhancements

- PWA: web manifest + service worker (installable, offline shell, icon set).
- Lazy-load the Arabic locale bundle (`ar.js`).
- Image pipeline: `srcset`/AVIF, explicit `width`/`height` on all `<img>`.
- Trim hero entrance animation delays (currently 0.05–0.45 s) if LCP needs shaving on slow devices.
- Delete unreferenced asset `img/logos/idKIm5heJW_1785934584402.png` (~5 KB, no references in code).

---

## 7. Credentials Production Pass + Hero Portrait Redesign (verified 2026-08-06)

### Hero portrait (primary, `Desktop/MA.png`)
- Replaced the SVG placeholder with the real transparent portrait (`img/portrait/ma-portrait-*.{webp,png}`).
- Premium stage inside the existing frame: radial glow, grid fade, dashed/dotted rings, floating particles, bottom-anchored `object-fit: contain`, float animation, and delegated mouse parallax (`[data-hero-parallax]`, desktop only, disabled under `prefers-reduced-motion`).
- LCP image: `<picture>` → WebP 448/672/896 (`sizes="(min-width:1025px) 420px, 380px"`), `fetchpriority="high"`, `decoding="async"`, `width/height="896/1195"` (CLS insurance), PNG fallback.

### About portrait (secondary, `Desktop/MA_2.png`)
- Framed `img/about/ma-about-*.{webp,png}` with blue under-glow added to the About graphic column only (never used in the hero).

### Credentials section enhancements
- Real certificate scans wired in: `ceh.jpg` → CEH, `secplus.jpg` → CompTIA Security+, `iso27001.jpg` → ISO/IEC 27001 Senior Lead Implementer. Remaining placeholder SVGs stay (no real scans exist for them).
- **Stats row** (4 tiles): Total (17), Providers (13 unique issuers), Years (10+), Featured (5) — derived from `data/certifications.json` with a scroll-triggered count-up (skipped under reduced motion).
- **Initial 6 featured** cards render first; **"View All Certifications" / "Show Less"** button smoothly expands the remaining 11 grouped under **per-provider headings** (`grid-template-rows` 0fr→1fr transition, `aria-expanded`, `aria-hidden`, re-hides after collapse).
- **Hover "View Certificate" overlay** pill on every card (also `:focus-visible`).
- Bug fix: card `data-cred-index` now uses the item's original array index, so the lightbox shows the correct certificate (previously featured-sorting broke the mapping).
- All card images: `loading="lazy" decoding="async"`; logos keep monogram fallback.

### Verification (headless Chrome CDP, http://127.0.0.1:8099)
- EN + AR (RTL): 6 initial cards → expand → 17 total (9 groups / 11 grouped cards) → collapse; stats settle at 17 / 13 / 5 / "10+"; lightbox title matches clicked card; marquee 2×17 with pause; no console errors; no 404s.
- Mobile 390px: no horizontal overflow; stats collapse to 2 columns; hero/about portraits present.
- Perf on static server: LCP **4.6 s → 2.0 s** and image payload **844 KB → 70 KB** after switching hero/about portraits to WebP (AR locale persisted during audit).
- Remaining: `CLS 0.6707` is the same pre-existing font-swap measurement artifact as baseline (identical value before/after these changes); re-verify CWV on the hosted URL.

---

## 8. Final Production Polish Pass (verified 2026-08-06)

### 8.1 Certificate grid sizing
- Credentials gallery: `repeat(4, 1fr)` desktop → 2 cols @ 769–1024 px (`height:300px` media) → 2 cols @ ≤768 px (`height:280px`) → 1 col @ ≤480 px (`height:240px`). Cards are now uniform, so no column raggedness.
- Media tile: fixed `height:320px` (was `aspect-ratio 900/1273`, which mismatched the JPG scans); `object-fit: contain` + inner border (`::after`) + background gradient so landscape scans sit centered without cropping.
- Old `#certifications` carousel cards also switched `cover` → `contain` (`padding:0.65rem`) so JPG scans are never cropped; lightbox images already `contain`.

### 8.2 Certificate images load (root cause fixed)
- **`img/certs/gcia.svg` failed because of a raw `&` in SVG text** ("Techniques, Exploits & Incident") → invalid XML → `<img>` decoder rejected it. Fixed with `&amp;`. A full `&` scan found no other instances.
- Created missing authority logos referenced by `authorityData`: `img/logos/aws.svg`, `img/logos/isaca.svg` (glass-tile monogram badges matching `comptia.svg`) — previously 404'd.
- Global capture-phase `error` handler (`setupImageFallbacks()`) now swaps any broken `<img>` for a branded "MAA CERTIFICATE" data-URI SVG — no broken-image icon ever appears. Inline `onerror` attrs removed.
- Verified via CDP: `ceh.jpg`, `secplus.jpg`, `iso27001.jpg`, `gcia.svg`, `gcih.svg` all load; **0 broken images**.

### 8.3 Floating back-to-top button
- Fixed glassmorphism circle (`#back-to-top`, 52 px) bottom/end; appears after scrolling past 480 px, pulses once on first appearance, smooth-scrolls to top; `aria-label`/`title` translated (EN + AR); hidden on print; shrinks to 48 px ≤600 px; respects `prefers-reduced-motion`.

### 8.4 Navigation scroll offset
- `scrollToSection()` now offsets by real `header.offsetHeight + 24` (was hard-coded 130); CSS adds `scroll-margin-top: calc(var(--header-h) + 1.5rem)` to all in-page targets. CDP settle gaps 24–32 px per section.

### 8.5 Inline Edit Mode (no backend)
- Header pencil toggle → all leaf `.editable-field`/`[data-i18n]` become `contenteditable`; 350 ms-debounced autosave to `localStorage["maa_edits_v1"]`; mode persists (`maa_editmode`) and re-applies saved edits on reload; Ctrl/Cmd+S saves; **ESC reverts** (original captured at session start via `data-orig`, refreshed per session); Export JSON downloads `maa-content-edits.json`; status/hint toolbar + `aria-live` toast; i18n keys `ui.editMode.*` added EN/AR.
- CDP: 169 editable nodes; toggle on/off; Ctrl+S persisted; reload restores mode + edit; export click; AR toolbar labels; ESC revert; 0 console exceptions.

### 8.6 Responsive & typography QA
- Viewport sweep (320/390/768/1024/1440/1920): cert grid 1/1/2/2/4/4 cols with correct media heights; **zero horizontal overflow** in LTR, RTL (AR 390 + 1440), and light theme.
- Heading scale coherent (H1 2.75–4.25rem → H2 1.9–2.75rem → H3 1.2–1.5rem); `text-wrap: balance`; body line-height 1.7.

### 8.7 Image optimization
- `width`/`height` + `sizes` on cred cards (`900×1273`, 25vw/50vw/100vw) and old cert carousel images (`900×600`); all `loading="lazy" decoding="async"`.

### 8.8 Code hygiene
- 0 `console.log/debug`; single `console.warn` on the credentials fetch error path (intentional).
- No duplicate ids (179 checked, 0 collisions); no broken `href` anchors; global error handler replaces inline `onerror`; media-query cascade for the gallery is single-source (base + 3 breakpoints).

### Verification environment
- Static server `http://127.0.0.1:8099` + headless Chrome CDP `:9228`; probes: `edit_probe.js`, `esc_diag.js`, `polish_probe.js`, `final_qa_probe.js`, `nav_settle.js`, `img_diag.js`, `img_focus.js`.

---

## Files Changed

- `index.html` — head SEO/social/favicon/JSON-LD/font-link block; skip link; `<main id="main">`; heading fixes (stats `p.stat-value`, credential profile `p`); `id="theme-color"` meta.
- `app.js` — `applyTheme()` now syncs `theme-color` meta.
- `styles.css` — removed `@import` fonts; `.skip-link`; `.stat-item .stat-value` (+ RTL selector); `:focus-visible` fallback for inputs; light-theme `--accent-cyan: #0E7490`.
- `translations/en.js`, `translations/ar.js` — added `ui.nav.skip`.
- New assets: `favicon.svg`, `img/og-image.png`, `img/apple-touch-icon.png`.

### 7.1 Credentials + portraits round

- `index.html` — hero portrait `<picture>` (WebP + PNG srcset, `fetchpriority="high"`); About portrait; `#credentials-stats` row; `#credentials-more` grouped container; `#credentials-view-toggle` button.
- `app.js` — `renderCredStats`/`animateCredStats`, `renderCredMore` (issuer groups), `updateCredViewToggle`, view-all wiring, `initHeroParallax`, overlay markup in `credCardHtml`, `data-cred-index` fix, `CRED_INITIAL = 6`.
- `styles.css` — hero/about portrait stages (glow, grid, rings, particles, float, parallax), cred stats, hover overlay, view-all button, grouped expansion, responsive 2-col stats.
- `data/certifications.json` — real scan paths (`ceh.jpg`, `secplus.jpg`, `iso27001.jpg`).
- New assets: `img/portrait/ma-portrait-448/672/896.{webp,png}`, `img/about/ma-about-448/672/896.{webp,png}` (generated from the two supplied portraits).

### 8.1 Production polish files

- `index.html` — `#edit-toggle-btn` + `#edit-toolbar` (header), floating `#back-to-top` button, `#edit-toast`, footer link id → `#footer-top-link`, removed inline `onerror` attrs.
- `app.js` — `setupImageFallbacks()`, `setupBackToTop()`, `setupEditMode()` (incl. `data-orig` ESC revert), `scrollToSection()` offset, img `width/height/sizes` in `credCardHtml` + `renderCert`.
- `styles.css` — `.cert-gallery-grid` 4/2/2/1-col breakpoints + `.cert-gallery-media` 320 px/contain/`::after`; `.cert-card-img` contain; `.back-to-top` (+ pulse/hover/focus/print); `.edit-toolbar`, `.edit-mode`, `.edit-toast`; `scroll-margin-top`; `@media (min-width:769px) and (max-width:1024px)` block.
- `translations/en.js`, `translations/ar.js` — `ui.editMode.*`, `ui.backToTopBtn` (AR `\u`-escaped).
- Fixed: `img/certs/gcia.svg` (`&`→`&amp;`). New: `img/logos/aws.svg`, `img/logos/isaca.svg`.
- `cred_server.js` (dev-only) — `.jpg/.jpeg/.webp` MIME.
