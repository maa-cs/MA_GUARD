# MA GUARD production readiness review

The production-readiness candidate preserves the existing GitHub Pages site, approved MA GUARD logo, and Signature Authority navy-and-gold design. It is on a separate review branch for approval.

## Content and evidence

- Condensed the hero while retaining the Senior Cybersecurity Consultant & Strategic Advisor positioning, CV download, and recruitment and advisory routes.
- Cross-checked all four career entries against the current CV. The timeline retains Versatile Solutions from May 2024, National Bank of Egypt from May 2015 to April 2024, Heliopolis University from June 2014 to April 2015, and NaviSat from June 2012 to January 2013. Removed the unused legacy timeline data that contained conflicting dates.
- Added CV-backed control testing, security monitoring, reporting, and biometric MFA context to the banking profile and case library. Kept client outcomes limited to those documented in the CV.
- Added security engineering and identity, plus control testing and assurance, to the advisory catalogue. The technical section now summarizes network engineering, intrusion analysis, infrastructure hardening, and identity controls above the existing toolkit.
- Kept GIAC GCIH, GCIA, and PECB ISO/IEC 27001 prominent. Added the ICaTAS 2019 research presentation to Training & Industry Contributions. The EC-Council authorship entries use the previously supplied course titles and agreement details.
- Kept HISN CS at its documented development stage and gave partnership inquiries a dedicated email subject. The contact section presents recruitment, advisory, and partnership routes without personal career ambitions.

## Mobile performance

The candidate skips layout for distant mobile sections, defers carousel measurements until they are near the viewport, and renders the detailed technical toolkit on demand. Dialogs sit outside the deferred sections to preserve viewport positioning and keyboard interaction. The language layer skips writes when text or attributes already match.

Paired Lighthouse 13.6.0 mobile runs used an identical local HTTP setup with the preceding production commit and the candidate. These are lab measurements.

| Locale | Performance score | Style and layout work | Total blocking time | Largest contentful paint |
|---|---:|---:|---:|---:|
| English | 72 → 86 | 3,971 → 2,425 ms | 1,310 → 468 ms | 1.76 → 1.90 s |
| Arabic | 74 → 75 | 4,690 → 2,827 ms | 1,090 → 817 ms | 2.06 → 2.75 s |

The Arabic font preload trial was omitted after a slower largest-content paint. Arabic mobile paint timing remains the main performance item to monitor after release. Production field metrics are outside this preview audit.

## Browser verification

Edge checks passed in English and Arabic RTL at 1440, 390, and 320 px, with both themes covered. The tests exercised navigation, case filters and dialogs, credential carousels, gallery images, the on-demand toolkit, contact drafts, and the CV link. Edge received the exact CV PDF in every view. Desktop headless Edge did not save a local copy during the run.

The selected case filter now uses navy text on gold in dark mode. Open dialogs suppress background interaction. Axe WCAG checks of the homepage and open case dialog returned zero violations in the tested views. Browser checks also verified the canonical URL, profile schema, image alternatives, and safe external-link attributes. The contact form prepares a draft for the visitor’s email provider; the tests sent no email. This audit does not establish full WCAG conformance or real-user performance.

The approval gate is the preview and this report. Deployment and live regression checks follow approval.

## Preview layout revision

The public preview uses one Professional Credentials section, with the professional reference list and experience timeline removed. The Advisory Services section includes a PNG-only reference strip for the documented Saudi National Bank and Diriyah engagements. The preceding performance and browser results describe the candidate before this layout revision. [Saudi National Bank mark](https://commons.wikimedia.org/wiki/File:Saudi_National_Bank_Logo.svg), [Diriyah project mark](https://commons.wikimedia.org/wiki/File:Diriyah_Seal.svg)

## Visual layout revision

The hero shows the supplied four metrics, followed by a PNG technology strip and icon links for LinkedIn, Upwork, and the CV. Advisory Services follows the hero. Its eight tiles use illustrative photography and small marks that identify the relevant engagement, credential, or technology. Professional Credentials shows the six existing flagship badges. Training keeps five courses, with shorter display names and the original titles retained as supplemental text. The NEXUS partner name is used pending a verified logo.

The source artwork for the social icons and technology marks comes from Devicon, Simple Icons, and the existing repository logos. The PDF document icon is the Font Awesome file-pdf icon, rasterized and colored for this layout under CC BY 4.0. Advisory photographs are generated illustrations of service areas. [Devicon assets](https://github.com/devicons/devicon), [Simple Icons assets](https://github.com/simple-icons/simple-icons), [Font Awesome license](https://fontawesome.com/license/free)

### About, advisory domains, and restored highlights

Restored the Professional & Academic Highlights gallery and its lightbox as a standalone section. The About statement and five advisory domains remain in place.

The preview was tested in headless Edge at 1440 px desktop and 390 px mobile. Lighthouse ran its desktop and mobile profiles against the local preview. The reported values are lab measurements.

| Language | Viewport | Performance | Accessibility | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| English | Desktop | 98 | 100 | 0.87 s | 3 ms | 0.011 |
| English | Mobile | 90 | 100 | 3.28 s | 86 ms | 0.001 |
| Arabic | Desktop | 94 | 100 | 1.14 s | 0 ms | 0.003 |
| Arabic | Mobile | 78 | 100 | 3.80 s | 302 ms | 0.004 |

The axe-core WCAG A/AA rules checked in light and dark mode reported zero violations in all four layouts. All five cards rendered without horizontal overflow, the advisory details opened with Enter, and Escape closed the Highlights lightbox after keyboard opening. Lighthouse flagged unused and unminified CSS and JavaScript. Mobile LCP remains above 2.5 seconds in both languages. Production measurements and broader manual assistive-technology testing are outside these results.

### Mobile performance follow-up

Compared commit 80611ad with the font and below-the-fold loading changes in Edge on the same loopback server with gzip enabled. Lighthouse used the desktop and mobile simulated throttling profiles. Mobile results are medians of three alternating before-and-after runs per language. Desktop results are one run per revision. The earlier uncompressed preview audit is a separate baseline.

| Language | Viewport | Performance before / after | LCP before / after | TBT before / after | Transfer before / after |
| --- | --- | --- | --- | --- | --- |
| English | Desktop | 99 / 100 | 0.66 s / 0.56 s | 0 ms / 0 ms | 893 kB / 236 kB |
| English | Mobile | 98 / 98 | 1.98 s / 2.22 s | 4 ms / 43 ms | 432 kB / 231 kB |
| Arabic | Desktop | 99 / 100 | 0.70 s / 0.48 s | <1 ms / 0 ms | 908 kB / 253 kB |
| Arabic | Mobile | 93 / 99 | 2.24 s / 2.13 s | 262 ms / 41 ms | 448 kB / 248 kB |

The page serves the existing Cairo, Inter, and JetBrains Mono families as local WOFF2 files. Their redistribution licenses are included in assets/fonts. Advisory photos, credentials, and the Highlights gallery load as visitors approach the relevant sections. The initial mobile requests no longer include the advisory image sprite. Arabic mobile initial transfer fell by about 45%. Both mobile LCP medians were below 2.5 seconds after the change. English mobile LCP increased by 0.24 seconds in this comparison.

The updated Lighthouse accessibility score was 100 in all four layouts. Automated axe checks found no violations under the tested rules in light and dark modes. Browser checks verified Arabic RTL, no horizontal overflow at 390 px and 1440 px, the five advisory cards and deferred photos, keyboard disclosure, and gallery open/close. These are preview lab measurements.
