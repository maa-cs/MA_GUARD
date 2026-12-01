# MA GUARD executive redesign review

The approval preview is on `codex/executive-redesign`. It builds on the existing working-tree updates, including the bilingual course listings and the streamlined landing page. Production approval is pending.

## Design and content

- The design uses an ivory and forest-green palette, serif display typography, and the existing portrait. The hero gives recruiters and consulting clients separate paths and includes a direct CV download. The supplied MA GUARD artwork appears in the header and the social sharing image. [Visual reference](https://bernik.com/)
- The current role is presented as cybersecurity and GRC consultant. Head of GRC and Cybersecurity Director are presented as target opportunities, with CISO as a longer-term goal. The profile includes selected experience at Versatile Solutions, the National Bank of Egypt, and the Ministry of Civil Aviation rather than a separate Journey section.
- The hero highlights SAMA CSF, PCI DSS, ISO/IEC 27001, SOC 2, NCA ECC, and NIST CSF. The existing case library, highlights gallery, credential showcase, advisory form, and technical toolkit remain available. The credentials section links to the PECB and GIAC issuer portals. The Training section retains both partners and all five courses.
- The HISN CS entry describes a cybersecurity project in development. Product features, milestones, and a public link need owner-provided details before they can be added.

## Implementation and verification

- The site remains static and uses relative paths for local assets. Language and direction are updated by the existing localization engine. The theme follows the device preference until the visitor chooses light or dark. The choice is remembered on the device.
- The browser loads responsive WebP portrait and logo assets. It defers the application scripts and uses a same-origin script policy, a restrictive object policy, and a referrer policy. The existing contact form still prepares an email in the visitor's email application.
- The canonical URL, alternate-language links, schema, sitemap, and social sharing metadata reference the confirmed live MA GUARD address. The legacy address returned HTTP 404 during the review. [Current production homepage](https://maa-cs.github.io/MA_GUARD/)
- Local Edge checks covered desktop, tablet, and mobile, English and Arabic RTL, both themes, direct links, credential and achievements rendering, case-study search and dialogs, tools disclosure, contact validation, and CV availability. The local file preview was also checked. [Preview](http://127.0.0.1:61901/)

## Approval items

- Confirm that the employment periods, the existing hero counts, and any specific figures or client references in the original case library are current and approved for publication.
- The CV is the existing PDF. Issuer links lead to verification portals, and individual credential status or holder-specific verification records are pending.
- The Arabic view uses a language query parameter and client-side translation. Independent Arabic indexing, production performance, third-party email delivery, and a full accessibility conformance audit remain unverified.
- The preview is local. Production publishing is outside this approval run.
