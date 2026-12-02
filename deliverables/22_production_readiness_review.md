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
