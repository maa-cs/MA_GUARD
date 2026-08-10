# Premium Executive Portrait — Hero Composition (Production)

The executive portrait in the `#hero` was reworked into a premium, fully integrated composition without changing the site's visual identity. This report records the analysis, the asset pipeline, the layer build, the CSS, and the headless verification results (LTR + RTL, desktop + tablet + mobile).

---

## 1. Why and what changed

- **Flipped the subject to face the content.** In the original frame the subject faces **right** in-frame (hair centroid x≈357, face skin band x 322–572, center x≈447). The portrait sits on the inline-end of the hero grid, so LTR was mirrored (`scaleX(-1)`) so the subject looks *toward* the copy. The flip is applied only to the picture wrapper and is cleared in RTL (`html[dir="rtl"]`).
- **Removed the opaque near-white backdrop.** The PNG/WebP variants were RGB with a near-white background (corners ≈ [201–202, 201–202, 201–202, 255]; center [240, 239, 234, 255]) — there was no real alpha. They were regenerated as **transparent, feathered cutouts** so the themed background shows through instead of a white card.
- **Layered a cybersecurity-themed background** inside the existing `.exec-portrait-stage`: two soft radial glows + slate gradient, two animated orbs, a fine grid mesh, an inline SVG circuit-line motif, a glowing rim, and a frosted-glass panel with three data bars — all in the existing palette tokens (`--primary-blue`, `--accent-cyan`, `--bg-slate*`, `--border-glow`, etc.). No new colors, fonts, or imagery.
- **Held desktop proportion at ≈37–40% of the hero grid** (grid now `1.2fr 0.8fr`; stage renders at 37.5% at 1440).

## 2. Portrait asset pipeline

Original `img/portrait/ma-portrait-896.png` (896×1195 RGB, opaque) regenerated via headless Chrome CDP canvas into RGBA cutouts at 896 / 672 / 448, both PNG and WebP:

- Background predicate: `(maxRGB − minRGB) < 40 && minRGB > 175`.
- Border flood-fill, chamfer distance transform, feathered alpha (`FEATHER = 1.6px`), near-edge RGB defringe (`t = a/255`).
- Encoded lossless PNG + WebP (quality 0.9).

| File | Dims | PNG | WebP |
|---|---|---|---|
| `ma-portrait-896` | 896×1195 | 915,713 B | 68,723 B |
| `ma-portrait-672` | 672×896 | 573,407 B | 40,643 B |
| `ma-portrait-448` | 448×598 | 270,416 B | 21,935 B |

Net vs. originals: PNG ≈ −0.5 MB; WebP ≈ negligible. Quality gate: face region 93.5% opaque / 0.6% partial / 5.8% clear; face background-predicate pass 9/11520 (specular highlights only, no holes).

## 3. Layer build (hero visual, `index.html`)

All decorative layers are `aria-hidden="true"`; the `<picture>` is wrapped in `<span class="exec-portrait-flip">`:

1. `.exec-portrait-stage` — new premium backdrop: two radial glows (blue top-start, cyan bottom-end), `linear-gradient(160deg, var(--bg-slate-light), var(--bg-slate) 58%, var(--bg-obsidian))`, `1px` `--border-glow` border, `--shadow-lg` + inset hairlines/glow.
2. `.portrait-orb--a / --b` — two 32px-blur gradient orbs with `orbDrift` keyframes (`will-change: transform`).
3. `.portrait-mesh` — 34px cyan 0.05 grid, radially masked.
4. `.portrait-lines` — inline SVG `viewBox 0 0 400 500` circuit lines, fading via mask 0.9 → transparent at 88%.
5. `.portrait-rim` — cyan inner rim (LTR inset-inline-start; explicit RTL override `left:auto; right:4%`).
6. `.hero-portrait-glow` / `.hero-portrait-ring-1/2` — retained ambient glow + rings (existing).
7. `.exec-portrait-flip > <picture>` — mirrored in LTR only.
8. `.hero-portrait-img` — bottom soft fade via `mask-image: linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)`.
9. `.exec-status` (status pill) and badges `.exec-badge-a/b/c` — z-order preserved.
10. `.portrait-glass` — frosted panel (bottom inline-end, 42% width, `backdrop-filter: blur(10px)`, top hairline `::before`) with 3 `.portrait-glass-bar` data bars (100 / 78 / 52%).

`prefers-reduced-motion: reduce` disables orb/glow/ring/float animations and flip transitions.

## 4. Verification (headless Chrome via CDP, static server 127.0.0.1:8099)

| Check | Result |
|---|---|
| Desktop 1440: stage = 37.5% of hero grid (target 35–40%) | Pass |
| Desktop 1440: stage box 426×532 (≈4:5) | Pass |
| LTR: `.exec-portrait-flip` transform `matrix(-1, 0, 0, 1, 0, 0)`; RTL: `none` | Pass (both) |
| Layers present: 2 orbs, mesh, lines SVG, rim, glass, glow, both rings | Pass |
| All decorative layers `aria-hidden="true"` | Pass |
| Status pill z-order intact (`statusZ: 3`), 3 badges present | Pass |
| Portrait chosen via `srcset`/`sizes`; files decode to 448/672/896 widths | Pass |
| Transparent margins — canvas avg alpha 120.6, white-box % 0.5 | Pass |
| Tablet 1024 / 768 / mobile 390: image centered in stage, contained, flip active in LTR | Pass |
| Document horizontal overflow — only pre-existing clipped ambient decorations (`body{overflow-x:hidden}`) | No regression |
| JS exceptions / console errors | 0 |
| Screenshots | `shot_portrait_en.png`, `shot_portrait_ar.png` |

**Note:** at ≤1024 the stage is full-width single-column (existing behavior) and caps at `max-height: 520px`; the portrait is `object-fit: contain`, `object-position: center`, so the face is never cropped. The image floats ±8px via the existing animation; any overshoot is clipped by `overflow: hidden` on the stage.

## 5. Files changed

- `img/portrait/ma-portrait-{896,672,448}.{png,webp}` — regenerated transparent feathered cutouts (originals overwritten).
- `index.html` — hero visual rework: `portrait-orb--a/--b`, `portrait-mesh`, `portrait-lines`, `portrait-rim`, `portrait-glass` (+3 bars), `exec-portrait-flip` wrapper, all `aria-hidden`.
- `styles.css` — `.exec-hero-grid` → `1.2fr 0.8fr`; `.exec-portrait-stage` layered premium backdrop + border/shadow/inset glow; new `.portrait-orb*`, `.portrait-mesh`, `.portrait-lines`, `.portrait-rim`, `.portrait-glass*`, `.exec-portrait-flip` (+ RTL override), `.hero-portrait-img` mask fade; `prefers-reduced-motion` block extended.
- `deliverables/16_premium_portrait_hero.md` — this report.

## 6. Open flags

- Resume PDF still absent site-wide (pre-existing): both "Download Resume" buttons (`#exec-hero-cta-2`, `#contact-cta-resume`) stay hidden until `assets/resume/Mohamed_Ashraf_Resume.pdf` exists (`setupResumeLinks()` in `app.js`).
- The final screenshots live in the temp harness (`%TEMP%\opencode\shot_portrait_en.png` / `shot_portrait_ar.png`) for client review; not committed.
