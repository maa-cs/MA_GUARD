# Deliverable 15 — Advisory Expertise & Consulting Services (Merge)

## Objective
Merge the overlapping homepage sections **Core Expertise** (`#expertise`) and **Executive Advisory** (`#services`) into a single unified section titled **"Advisory Expertise & Consulting Services"**, removing all duplication while preserving the premium visual identity and the `#services` anchor.

## What Was Removed
### Core Expertise section (fully removed)
- `index.html`: `#expertise` section markup; `#nav-expertise-link`; `#footer-link-expertise`.
- `app.js`: `EXPERTISE_ICONS`, `expertiseItems`, `renderExpertise()`, `setupExpertise()`.
- `translations/en.js` + `translations/ar.js`: `ui.nav.expertise`, `ui.eyebrows.expertise`, `ui.expertiseHdr`, footer expertise refs, the `expertise` array (14 items).
- `styles.css`: entire `.expertise-grid`, `.expertise-card`, `.expertise-icon`, `.expertise-tags` block; responsive rules; RTL `isolate` for `.expertise-tags span`.

### Old Services tab system (fully removed)
- `index.html`: service-tab navigation (`#srv-nav-buttons-container`), detail card (`#service-detail-card`) markup.
- `app.js`: `servicesContent`, `activeServiceKey`, `renderServiceDetail()`, `setupServiceTabs()`.
- `translations/en.js` + `translations/ar.js`: the 10-item `services` map (nav + detail copy).
- `styles.css`: `.services-layout`, `.services-nav`, `.service-nav-btn*`, `.service-content-card*`, `.service-tags`, `.service-tag`, `.service-list*`, their RTL overrides and responsive rules.
  - Note: the methodology section's duration chips previously reused `.service-tag`; their pill styling was folded directly into `.method-duration` so the Approach section keeps its look.

## What Was Added / Changed
### New unified section (`id="services"`, at old expertise position)
- Header: eyebrow `ui.eyebrows.services`, title **"Advisory Expertise & Consulting Services"**, subtitle as supplied by user, plus a short intro paragraph (`ui.servicesHdr.intro`).
- Two-column layout:
  - **Framework & Technical Expertise** (`#advisory-capabilities`, 12 cards)
  - **Consulting Services** (`#advisory-services`, 12 cards)
- Data in `app.js`: `ADVISORY_ICONS` (16), `advisoryCapabilities`, `advisoryServices`, `renderAdvisoryCards()`, `renderAdvisory()`, `setupAdvisory()` (wired into init and `refreshAll()`).
- Each card: icon + title + one concise description. Titles/descriptions are wrapped in `editableField()` so **Edit Mode** works exactly like every other card type.

### i18n
- `translations/i18n.js`: doc comment updated.
- `translations/en.js`: new `advisory.capabilities` (12 keys) and `advisory.services` (12 keys); `servicesHdr` gained `intro`; `ui.advisory` gained `capabilityHdr`/`serviceHdr`; `ui.servicesHdr.title`/`desc` finalized.
- `translations/ar.js`: fully translated (escaped `\u` strings, matching existing convention), verified in-headless via RTL render.

### Nav / footer
- Nav order now: Home → About → Services → Projects → Contact → Hire Me (Services anchors to `#services`).
- Footer "Core Standards" links retained and still resolve to `#services`.

## Verification (headless Chrome, EN + AR)
- Section renders with exactly 24 cards (12 + 12) in both languages; `#expertise` and all old tab nodes absent from DOM.
- Nav contains 4 links + Hire Me; no expertise link; footer expertise link gone.
- AR mode: `dir="rtl"`, all headers/cards in Arabic, 12 + 12 cards.
- Edit Mode: toggles on; 106 editable fields total, 48 of them inside the advisory cards (24 titles + 24 descriptions).
- Layout: `.advisory-layout` and `.advisory-grid` are 2-column at desktop, collapse to 1-column on ≤1024 (main columns) / ≤768 (cards); section spans the container within the viewport in both directions in EN and RTL.
- Zero console errors / JS exceptions across both languages.
- Remaining `128px` (EN) / `160px` (AR) document overflow is **pre-existing** and caused solely by decorative elements (`glow-orb`, `hero-bg-radial`, `hero-portrait-ring`, `cert-frame-art`/`cert-card-img`/`cert-card-logo`); no `.advisory-*` element contributes to overflow.

## Zero-Duplication Confirmation
- Hero/executive summary: engineering-led one-liner — no overlap.
- Certifications gallery + Credentials: credential facts, not advisory offerings.
- Case studies: specific delivery outcomes, not service descriptions.
- Approach (methodology): delivery process, not offering list.
- Footer: contact/CTA + credential chips only.
- The old expertise items (e.g., PCI DSS / ISO 27001 implementation) now live once — as cards in the advisory section.

## Follow-up Fix — Resume Download Guard
- The two "Download Resume" buttons (hero `#exec-hero-cta-2`, contact `#contact-cta-resume`) pointed to `assets/resume/Mohamed_Ashraf_Resume.pdf`, which did not exist (404).
- Added `setupResumeLinks()` in `app.js` (wired into `DOMContentLoaded`): it issues a `HEAD` request for the PDF on load and hides both buttons until the file actually exists, then shows them automatically when present.
- Verified headless: buttons `display:none` while the file is missing, restored when a file exists; placeholder used for testing was removed afterward — no fake resume shipped.
- When the real PDF is ready, place it at `assets/resume/Mohamed_Ashraf_Resume.pdf` (create the `assets/resume/` folder) and the buttons will appear on next page load.

## Files Changed
- `index.html`
- `app.js`
- `styles.css`
- `translations/en.js`
- `translations/ar.js`
- `translations/i18n.js`
