# 20 — Production Audit & Hardening Report

Date: 2026-08-08
Scope: Homepage (`index.html`), live hero (`hv2-*`), edit mode, translations, data files, CSS.
Status: Audit complete — low-risk auto-fixes applied and verified; medium/high-risk items flagged with recommendations.

---

## 1. Auto-Fixed This Round (low-risk, verified)

### 1.1 Dead CSS removal (styles.css)
Confirmed dead classes (0 references in every root `.html`/`.js`, including `hero-preview.html`) were removed:

| Removed | Where it was |
|---|---|
| `.credential-card`, `.credential-card::after` | old credentials block |
| `.case-card-head` (+ its `@media 768` rule) | old case-card header |
| `.cred-sub-hdr` (+ `h3`, `h3::before`, `p`) | old credential sub-header |
| `.cred-gallery-head`, `.cred-gallery-hint` (+ `svg`, + `@media 480` rule) | old gallery header row |
| `.cert-card`, `.cert-gallery-arrow`, `.cert-lightbox`, `.cert-lightbox-panel`, `.cert-lb-media`, `.cert-lb-info`, `.cert-lb-nav`, `.cert-lb-prev`, `.cert-lb-next` | orphaned old lightbox media rules |
| `.industry-card`, `.credential-card` | removed from the shared `.card, .case-card, .advisory-card, .contact-form, .timeline-card` surface selector |

Verification: brace balance 0 / min depth 0; 0 remaining refs to any removed class across all root `.html`/`.js`/`.css`; all `<style>` blocks still balanced.

Important audit correction: the large legacy blocks (`.hero-grid`/`.hero-content`/`.hero-title`/`.hero-role`/`.hero-ctas`/`.hero-eyebrow`/`.hero-trust`, `.about-grid`, `.badge-*`, `.logo-*`, `.method-*`, `.timeline-*`, `.advisory-col-*`, `.stats-*`, `.industry-*`, `.tech-grid`, `.reason-num`, `.placeholder-note`, `.cards-grid`, `.card-icon`, `.content-card`, `.content-grid`, `.approach-section`, `.d1`/`.d3`/`.d4`) are **NOT dead**: `hero-preview.html` shares `styles.css` and still uses the legacy hero/about/badge/logo classes. Deleting them would break the preview file. `body.rtl-mode` mirrors reference only live classes.

Recommendation: retire `hero-preview.html` (and its duplicated `hv2-*` CSS) once the live homepage is accepted, then delete the legacy `.hero-*`/`.about-*` blocks in a single follow-up pass. Not done now (medium risk, out of "low-risk auto-fix" scope).

### 1.2 Metrics consistency
- Hero now shows **6 Featured Certifications** (was 5). Data validated: `data/certifications.json` = 17 items, 6 featured (`iso27001-la`, `iso27001-sli`, `ceh`, `comptia-secplus`, `gcih`, `gcia`), 13 distinct issuers — matching the three hero metrics (17+, 13, 6).
- Applied to both `index.html` and `hero-preview.html`.

### 1.3 i18n key retirement
- `ui.hero.valueP2` removed (text merged into `valueP1` in en/ar). No remaining `valueP2` references except historical entries in `deliverables/19_hero_v2_phase2.md`.

---

## 2. Guarded Broken/Placeholder Links (medium risk — needs human action before public launch)

These do not render broken today because the JS guards them, but they will remain inert until real data is provided:

| Link | Location | Guard | Action required |
|---|---|---|---|
| `assets/resume/Mohamed_Ashraf_Resume.pdf` | `index.html` ~l176 (`#hv2-cta-2`), ~l495 (`#contact-cta-resume`) | `setupResumeLinks()` in `app.js` does a HEAD fetch and keeps buttons hidden until the file exists | Upload the resume PDF to `assets/resume/` (directory does not exist yet) |
| `https://wa.me/` | `index.html` ~l517 | `setupWhatsAppLinks()` keeps WhatsApp links hidden until a non-empty number is configured | Set the real WhatsApp number in config |
| LinkedIn `https://www.linkedin.com/in/mohamed-ashraf` | `index.html` ~l501 | none | Verify the profile URL resolves |

---

## 3. Verified Clean (no action)

- **i18n**: `maa_i18n_check.js` passes 179/180 real keys (en/ar parity). The single "missing" is the known false positive: dynamic `I18n.get("ui.caseFilters." + id)` prefix.
- **Syntax**: `node --check` passes on `app.js`, `translations/en.js`, `translations/ar.js`.
- **JSON**: `data/certifications.json` parses (17/6/13 as above).
- **Runtime-populated empties**: `#cred-lb-title` h3 (populated on lightbox open), `.nav-main-site` (JS hook), `.case-filter.active` (built by string concat in `renderCaseFilters`), `.hidden` (native attribute, not the dead `.hidden` class).
- **Career timeline**: hidden via `career-disabled` on `<html>` unless `?career=true`; 4 entries (2014–2016 Ministry of Civil Aviation → 2021–present Versatile Solutions). Data intact, just not rendered.
- **Edit mode**: toolbar = Save, Cancel, Undo (disabled when empty), Export JSON, Reset, Exit Editing; `?edit=true` / Ctrl+Shift+E gate; undo stack capped at 50; localStorage `maa_edits_v1`; export produces structured JSON.

---

## 4. Previously Known & Handled (no re-reporting)

- WhatsApp guard history: `deliverables/17_final_homepage_refinement.md`
- Resume guard history: `deliverables/15_advisory_expertise_merge.md`
- i18n key retirement list: `deliverables/19_hero_v2_phase2.md`
- Hero v1 → v2 transition + preview: `deliverables/14_executive_hero_preview.md`, `deliverables/16_premium_portrait_hero.md`

---

## 5. Remaining Recommendations (not applied — medium/high risk or out of scope)

1. **Resume upload** (medium): create `assets/resume/` and add the PDF; verify both `#hv2-cta-2` and `#contact-cta-resume` appear.
2. **WhatsApp number** (medium): set the real number so WhatsApp CTAs enable.
3. **LinkedIn verification** (low): confirm the profile URL is the intended one.
4. **Retire `hero-preview.html`** (medium): single-source the hero; then remove legacy `.hero-*`/`.about-*`/`.badge-*`/`.logo-*` CSS and their RTL mirrors.
5. **Deep-audit the remaining legacy blocks** before any larger CSS purge: `.timeline-*`, `.method-*`, `.advisory-col-*`, `.stats-*`, `.cards-grid`, `.content-*`, `.approach-section`, `.tech-grid`, `.reason-num`, `.placeholder-note`, `.d1`/`.d3`/`.d4` are referenced only by `hero-preview.html` today, not `index.html`.

---

## 6. Verification Commands (re-run after any future change)

```
node --check app.js
node --check translations/en.js
node --check translations/ar.js
node -e "const c=require('./data/certifications.json');console.log(c.length, c.filter(x=>x.featured).length, new Set(c.map(x=>x.issuer).filter(Boolean)).size)"   # expect: 17 6 13
node "%TEMP%\maa_i18n_check.js"   # expect: keys checked 180 | missing 1 (known false positive)
```
