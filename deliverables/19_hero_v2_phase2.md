# 19 — Executive Hero V2 (Phase 2: Audit + Preview)

**Scope:** Hero section only. No other homepage section touched. Design tokens, colors, typography, navigation, and the existing production hero remain **unchanged** — the new hero is delivered as a **preview** (`hero-preview.html`) and the production hero is **not replaced** until reviewed.

---

## 1. STEP 1 — Current Hero Content Audit

Current production hero (`index.html` lines 131–319, classes `exec-hero-*`) vs. the requested V2 structure.

### 1.1 Copy duplication (inside the hero and with other sections)

| # | Finding | Evidence |
|---|---------|----------|
| D1 | **Decade claim repeated 3×** — `ui.hero.valueProp` ("Ten years in regulated industries"), `ui.hero.summaryP1` ("For more than a decade"), and the old profile/credentials stats ("10+ Years") all state the same number. | en.js `hero.valueProp`, `hero.summaryP1` |
| D2 | **Same message, two phrasings** — value prop "turn compliance pressure into a strategic advantage" ≈ summaryP1 "reduce audit risk, accelerate compliance". Two near-parallel pitches stacked in one section. | en.js |
| D3 | **"17+ certifications" in two places** — `hero.summaryP2` AND the dormant hero metrics keys (`ui.hero.metricCerts`). Also echoed by `#credentials` (17/13). | en.js, index.html |
| D4 | **Availability said twice** — status pill "Available for advisory engagements" + Quick Profile row "Availability / Available for Consulting". | index.html lines 219/306 |
| D5 | **Geography stated 3×** — eyebrow "Saudi Arabia & GCC", profile "Based in Saudi Arabia / Riyadh, KSA", role title. | index.html |
| D6 | **Client names repeated** — hero trust ribbon (SNB, Diriyah, NBE, MCA) duplicates Career-4 name-drops (SNB/Diriyah) and Case Studies clients (NBE, MCA). | index.html lines 256–276 |
| D7 | **Framework badges echo the tech stack** — floating badges (PCI DSS / ISO 27001 / SOC 2) duplicate the Tech Stack Security group chips. Acceptable as signals, but the V2 value prop must not repeat frameworks. | index.html lines 242–251 |

### 1.2 Reading weight / structure

- **~250 words of body copy** inside the hero: 1 value-prop paragraph (~65 words) + Executive Summary card (2 paragraphs, ~115 words) + Quick Profile card (5 rows). This is a full second screen merged into the hero — it competes with the "executive" positioning and buries the value prop.
- **Dormant i18n keys** — `ui.hero.{metricYears,metricAssess,metricCerts,metricSuccess}` + `metricsAria` + `fwAria` exist in EN/AR catalogs and `.exec-hero-metrics` CSS exists, but **no markup renders them** (dead keys, drift risk).
- **`#about` anchor** is on the merged about block; nav must keep resolving to `#about` in V2.

### 1.3 CTA copy vs. spec

| Current | Requested |
|---|---|
| "Schedule Strategic Briefing" (primary) | "Book a Consultation" (primary) |
| "Download Resume" (secondary) | "Download Resume" (secondary) — kept; note: **resume PDF still missing** (`assets/resume/Mohamed_Ashraf_Resume.pdf`), CTA is guarded on the live site |
| "View Featured Projects" (tertiary) | "Featured Engagements" (tertiary) |

### 1.4 Portrait

- Already mirrored in production via `transform: scaleX(-1)` (LTR) so the subject faces the copy — matches the "consider a horizontal flip" instruction; V2 keeps this and disables it under `dir="rtl"`.
- Backdrop is already branded CSS (orbs / mesh / linework / glass bars) — no server-room or stock imagery to remove. V2 refines it: adds a **subject spotlight + vignette** for depth and a cleaner executive seat.

### 1.5 Metrics availability (verified)

From `data/certifications.json` (17 entries) + live sections:

| Metric | Value | Source |
|---|---|---|
| Professional certifications | 17 | data/certifications.json (exact count) |
| Certification bodies | 13 | issuer normalization (IRCA, PECB, AXELOS, ITIL counted individually) |
| Featured certifications | 5 | `featured: true` flag |
| Years experience | 10+ | career history (also required in the V2 profile card) |

`#trust-metrics` (section 2) already displays **21+ / 60–80% / 8** — the V2 hero metrics row uses **17+ / 13 / 5**, so nothing is duplicated anywhere on the page.

---

## 2. STEP 2 — Preview build

**File:** `hero-preview.html` (project root). Standalone page: top = **Hero V2** (new `hv2-*` classes, all design tokens pulled from the real `styles.css`), below = **current production hero copied verbatim** for side-by-side review. `index.html`, `styles.css`, catalogs, and `app.js` were **not modified**.

### V2 structure (matches the requested spec exactly)

1. **Executive Eyebrow** — `Cybersecurity & GRC Advisory · Saudi Arabia • GCC • Global` (adds *Global*).
2. **Executive Name** — Mohamed Ashraf Abd El-Aziz.
3. **Executive Title** — Cybersecurity & Governance, Risk & Compliance Consultant.
4. **Value prop** — exactly 2 short paragraphs, ~25 words each, covering Enterprise Security, Banking, Compliance, Executive Advisory, Business Outcomes; **no framework names**, no resume-style lists.
5. **Trust Metrics** — ONE row, 3 verified stats: `17+ Professional Certifications` · `13 Certification Bodies` · `5 Featured Certifications`. Distinct from the `#trust-metrics` band (21+ / 60–80% / 8) and from the profile card's 10+ Years.
6. **CTAs** — Primary `Book a Consultation` (→ #contact) · Secondary `Download Resume` (guard still applies until PDF exists) · Tertiary `Featured Engagements →` (→ #projects).
7. **Executive Portrait** — same `img/portrait/` cutout set; kept LTR mirror flip (off in RTL); refined premium backdrop (soft gradient orbs, glass panel, mesh grid, plus new subject spotlight + vignette for depth). `fetchpriority="high"`, intrinsic w/h set (no CLS).
8. **Profile card (beside portrait)** — compact 5-fact card: MSc Communication Engineering · Cybersecurity & GRC Consultant · Saudi Arabia · Banking • Enterprise • Critical Infrastructure · 10+ Years.
9. Kept: availability status pill, slim trust strip (4 clients), social links (text-only, no SVG), scroll hint (points to the reference hero in preview; to `#trust-metrics` in production port).
10. **`#about` anchor retained** on the hero section.

### Responsive behaviour decisions (flagged)

- **Mobile reorder:** on ≤640px the metrics row moves *below* the CTAs (CSS `order`), so the primary CTAs sit higher and stay visible per the acceptance criteria. Full spec order is preserved on desktop/tablet.
- **320px:** on a 320×568 device the primary CTA renders at the top of the next screen (y≈523 with the fold at 568) — full width, tappable, no overflow. All three CTAs are fully visible from 390×844 and up. This is the physical limit of 2 paragraphs + name on a 320px canvas.

---

## 3. Before vs. After comparison

| Aspect | Current production hero | Hero V2 (preview) |
|---|---|---|
| Value prop | 1 paragraph, ~65 words, framework-flavored | 2 short paragraphs, ~25 words each, outcome-focused, no frameworks |
| Body copy in hero | ~250 words (value + Exec Summary card + profile card) | ~55 words value + compact 5-fact card |
| Metrics | None rendered (dead keys in catalogs/CSS) | One verified row: 17+ / 13 / 5 |
| CTA copy | Schedule Strategic Briefing / View Featured Projects | Book a Consultation / Featured Engagements |
| Profile | 5-row list incl. nationality + "available" row | Compact executive card (MSc, role, Saudi Arabia, Banking • Enterprise • Critical Infrastructure, 10+ Years) |
| Portrait treatment | branded stage (orbs/mesh/glass), mirror flip | same stage + subject spotlight + vignette; flip LTR-only |
| Duplication | decade ×3, availability ×2, geography ×3, client names cross-section | decade ×1 (card), availability ×1 (pill), geography ×1 (eyebrow + card), clients only in trust strip |
| Frameworks in copy | badges + "SAMA/NCA/PCI/ISO/NIST" flavor | badges only as visual chips; copy clean |
| i18n dead keys | metricYears/Assess/Certs/Success + fwAria unused | rendered row reuses metricCerts; new keys flagged for Phase 3 (metricBodies, metricFeatured, valueP1/P2, profileRole/Sectors/Tenure) |
| Console errors | SVG path parse warning (Upwork icon) + 404 | **none** (favicon linked; socials are text-only) |

---

## 4. QA Report (headless Chrome, CDP, real `styles.css`)

Method: `python -m http.server 8099` (project root) + `chrome --headless=new --remote-debugging-port=9228`; measured via CDP `Emulation.setDeviceMetricsOverride` + computed layout.

| Viewport | H. scroll overflow | Primary CTA | Secondary CTA | Tertiary | Portrait | RTL ok |
|---|---|---|---|---|---|---|
| 320×568 | 0 | y523–567 (fold edge) | 585 | 646 | 278×348, flipped | — |
| 390×844 | 0 | visible | visible | visible | 348×436, flipped | yes |
| 768×1024 | 0 | visible | visible | visible | 705×518 | — |
| 1024×768 | 0 | visible | visible | visible | 949×518 | — |
| 1440×900 | 0 | visible (y894) | visible | 955 (1 line below fold) | 333×416 | yes |
| 1920×1080 | 0 | visible | visible | visible | 317×396 | — |
| RTL 390 / 1440 | 0 | yes | yes | — | mirror disabled (`transform:none`) | — |

- **No horizontal overflow** at any breakpoint (the only flagged "overflows" are the intentionally off-canvas decorative orbs/radials, clipped by `overflow:hidden`).
- **Zero console errors, zero network failures, zero exceptions** in the preview (favicon linked; SVG parse warning eliminated).
- **Pre-existing issues verified separately** on the live `index.html` (not introduced by V2): SVG path parse warning (Upwork icon in current hero socials) + a 404 (missing asset) — both already present on production.
- **A11y:** semantic `<h1>` name, `role="list/listitem"` metrics, `aria-label` on metrics & profile card, logical CSS properties (`inset-inline-*`, `text-align: start`) for automatic RTL, `dir=rtl` disables the portrait mirror, focus-visible inherited from site styles.
- **Performance/CLS/LCP:** portrait has `width`/`height` + `aspect-ratio` (no layout shift), `fetchpriority="high"`, `decoding="async"`; no new assets introduced.
- Preview file syntax: 721 lines, braces balanced.

---

## 5. Open items / flags

1. **Resume PDF missing** — `assets/resume/Mohamed_Ashraf_Resume.pdf` does not exist; the secondary CTA stays hidden on the live site until the asset is added. (Pre-existing.)
2. **WhatsApp placeholder** — `wa.me/` number still a placeholder (pre-existing, outside hero scope).
3. **320px physical limit** — primary CTA at the fold edge; acceptable, documented above.
4. **Production 404 + SVG warning** — pre-existing; candidates for a small housekeeping pass (not hero Phase 2).
5. **i18n keys to add in Phase 3** (port step): `valueP1`, `valueP2`, `metricBodies`, `metricFeatured`, `profileRoleLbl/Val`, `profileLocationVal`, `profileSectorsLbl/Val`, `profileTenureLbl/Val`; retire dead `metricYears`, `metricAssess`, `metricSuccess`, `fwAria`, `summaryHdr/P1/P2`, `profileAria`, `q2*`, `q4*`, `q5*`, `portraitCaption` (EN + AR).

---

## 6. Next phase (Phase 3 — only after this preview is approved)

1. Replace the hero block in `index.html` (lines 131–319) with the V2 markup, keeping `#about` anchor.
2. Add `hv2-*` CSS to `styles.css` (currently inlined in the preview).
3. Update `translations/en.js` + `ar.js` with new keys / copy; remove dead keys; re-run `validate_i18n2.js`.
4. Re-run the full-page QA suite (all 10 sections, EN + AR, all breakpoints).
