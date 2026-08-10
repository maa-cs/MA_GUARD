# Executive Hero — Approved & Adopted (Production)

The merged executive hero (originally proposed as `#executive-hero-preview`) has been **approved by the client and promoted to production** as the site's `#hero`. The original `#hero`, the stats ribbon, and `#about` are deleted. This document records what was adopted, the verification performed, and the open flags.

---

## 1. What was adopted

The merged section became `<section id="hero" class="hero main-section">`, keeping the existing `.hero` chrome (animated cyber background, min-height, overflow guard) plus the production class set from the approved preview:

- **Above the fold:** eyebrow → H1 name → executive title → value proposition → CTAs (primary `#contact`, secondary resume PDF download, tertiary `#projects`) → one trust band (4 metrics + 5 framework pills) → framed portrait with status dot, floating certification badges, and caption.
- **Below the fold (same section):** animated scroll indicator → Executive Summary (2 paragraphs) + Quick Profile (5 facts).
- **Structural details:** portrait stage carries `data-hero-parallax` (reuses `initHeroParallax()` in `app.js`); portrait image is `fetchpriority="high"`/`decoding="async"`; the lower cards expose `id="exec-hero-summary"` as the About target; no duplicate `id`s; hero content stays out of Edit Mode (`data-i18n` only, no `editable-field`).

**Retired:** original `#hero` markup, `.stats-ribbon`, `#about`, the preview flag/badge, the `?nopreview=1` opt-out script, and the preview-scope CSS.

## 2. Navigation & i18n changes

- Nav "About" (`#nav-about-link`) and footer "About" (`#footer-link-about`) re-pointed to `#exec-hero-summary`. No `app.js` change was needed — `setupNavigation()` (app.js:208) handles `#hash` clicks generically.
- `ui.heroPreview.*` → `ui.hero.*` (34 keys in each locale). Old `ui.hero`, `ui.stats`, and `ui.about` keys deleted as dead. AR strings remain `\u`-escaped. Verified 34/34 key parity EN ↔ AR and no leftover `heroPreview`/`stats`/`about` references in either file.
- `styles.css`: preview flag/badge styles and the `#executive-hero-preview.exec-hero-preview` scope rule removed; `#executive-hero-preview` replaced by `#hero` in the `@media print` hide list. The `.exec-hero-*` class set (used by the live markup) was kept as-is to avoid visual regressions.

## 3. Verification (headless Chrome via CDP, static server 127.0.0.1:8099)

| Check | Result |
|---|---|
| `#hero` is `SECTION.hero.main-section`; `#about` and `.stats-ribbon` absent | Pass |
| Single `h1` in hero; name "Mohamed Ashraf Abd El-Aziz" | Pass |
| CTAs: `#contact` · `assets/resume/Mohamed_Ashraf_Resume.pdf` (download) · `#projects` | Pass |
| Trust band: 4 metrics, 5 framework pills; 5 profile rows; 2 summary paragraphs | Pass |
| `data-hero-parallax` on `.exec-portrait-stage`; portrait `fetchpriority="high"` | Pass |
| Nav/footer About hrefs → `#exec-hero-summary`; id present | Pass |
| Nav click scrolls to summary and lands in viewport (header offset applied) | Pass |
| Mobile 390 — single-column grid; metrics 2-col; no hero-induced overflow | Pass |
| AR — `lang="ar"`, `dir="rtl"`, `body.rtl-mode`; Arabic copy renders (name "محمد أشرف عبد العزيز", "الرياض، المملكة العربية السعودية") | Pass |
| JS exceptions / console errors | 0 |
| Document horizontal overflow at 1400 / 390 — only pre-existing `glow-orb-1` (below) | No regression |

**Pre-existing overflow note (deferred, unchanged by this phase):** the only un-clipped horizontal overflow on the page is the decorative `div.glow-orb.glow-orb-1` (right edge = document `scrollWidth`, e.g. 1519px at a 1400 viewport; 509px at 390). Hero-internal decorations (`hero-bg-radial`, portrait rings) extend beyond the viewport but are clipped by `#hero { overflow: hidden }` and do not contribute to `scrollWidth`. `glow-orb-1` predates this phase and is tracked for a future fix.

**Flags carried forward:**
- `assets/resume/Mohamed_Ashraf_Resume.pdf` is still missing site-wide (pre-existing) — the hero "Download Resume" CTA and the contact-section resume link both need the file added before launch.
- "Egyptian Nationality (Egypt)" and "MSc Communication Engineering" in the Quick Profile come from the brief. The resume PDF is not present in the repo, so they could not be cross-checked against it here; they were part of the approved preview content.
- `img/about/ma-about-*` portraits are now unused (the About portrait was retired with `#about`).

## 4. Files changed (production adoption)

- `index.html` — old `#hero`, stats ribbon, and `#about` removed; preview section promoted to `#hero.hero.main-section` with `.hero-bg` ambient markup, `data-hero-parallax` on the portrait stage, H1, eager portrait, no preview flag; About anchors re-pointed; `?nopreview=1` script deleted; all `ui.heroPreview.` → `ui.hero.`.
- `styles.css` — preview-only styles (`exec-preview-flag`, `exec-preview-dot`, `#executive-hero-preview.exec-hero-preview`) removed; `@media print` hide list now uses `#hero`.
- `translations/en.js`, `translations/ar.js` — `ui.heroPreview.*` consolidated to `ui.hero.*`; dead `ui.hero`/`ui.stats`/`ui.about` keys removed (34 keys per locale, AR `\u`-escaped).
- `deliverables/14_executive_hero_preview.md` — this report (proposal → adoption record).
