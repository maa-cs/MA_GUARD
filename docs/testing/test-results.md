# Gate A test results

## Passed

- Git bundle verification and separate checkout of production commit `b3915d7`. ZIP, restored checkout and live Pages matched for HTML, CSS, JavaScript and the 448 px portrait after normalizing text line endings.
- Restored Arabic baseline loaded and rendered all five existing advisory cards in Chrome.
- Live Chrome screenshots at 390, 768 and 1440 px, for English and Arabic in both themes. All 12 variants rendered five advisory cards without horizontal overflow.
- Chrome tests for every concept at 360, 390, 768, 1024, 1440 and 1920 px, in both languages and themes. All 72 variants resolved the navigation anchors, loaded the original portrait and rendered ten content sections without horizontal overflow.
- At 390 px, keyboard Enter opened native engagement disclosures in each concept and language. Engagement filters showed the matching card. An empty knowledge category announced its state. The CV URL returned HTTP 200 with a PDF media type.
- Language and appearance persisted across reload. The browser test reported no JavaScript exceptions or failed asset requests after excluding the optional browser favicon request.
- Axe reported zero violations under the selected WCAG tags in 24 runs covering desktop and mobile, every concept, both languages and both themes. This result covers automated rules exercised in the tested states.
- Reduced-motion was emulated throughout the concept matrix. The styling uses native controls and removes transitions under that preference.

## Blocked or deferred

- Headless Edge exited during launch in this run. Chrome completed the entire matrix. Firefox, WebKit and manual screen reader testing remain for the selected implementation.
- The existing Lighthouse measurements are the production baseline from 2 December. Prototype scores and production build checks are deferred until an architecture and design are selected.
- Third-party sign-ins, consultation email delivery and independent credential verification were excluded. The concepts display the existing contact addresses and clearly label the consultation action as an email draft.

The local recovery evidence folder contains the 12 baseline screenshots, 24 full-page concept screenshots, and `browser-results.json`. Screenshots and source recovery artifacts are kept outside the published site.
