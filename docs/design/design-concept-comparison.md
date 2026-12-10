# Gate A design comparison

Open the [comparison page](http://127.0.0.1:8000/design-lab/) using the local server command in the README. Each concept has the same portrait, career draft, evidence, filters and contact channels. All are single-page prototypes with English, Arabic RTL, light and dark modes. The consultation action opens a pre-addressed email draft.

| Direction | Palette and typography | Layout and motion | Strength and trade-off |
| --- | --- | --- | --- |
| A · Executive Authority | Navy, champagne, off-white. Georgia editorial display with Inter and Cairo. | Portrait arch, horizontal credibility band, prominent career timeline. Native disclosure and 160 ms border feedback. | Strong first impression for executive audiences. Technical depth is secondary to the career narrative. |
| B · Cyber Precision | Dark blue, teal, cool neutrals. Inter and Cairo. | Framed hero, square portrait and modular Bento sections. Native disclosure and 160 ms border feedback. | Scannable technical evidence and strong case-study placement. A denser page can feel less personal. |
| C · Strategic Editorial | Ivory, charcoal, muted green. Georgia display with Inter and Cairo. | Image-first hero and two-column editorial chapters with a dedicated knowledge rhythm. Native disclosure and 160 ms border feedback. | Strongest platform for research and publishing. Recruiters traverse a longer editorial flow. |

All three share a dependency-free static implementation and neutral static hosting requirements. Reduced motion removes transitions. A and C require editorial restraint as the page grows. B needs strict control of card density and nested grid behavior in RTL.

## Weighted assessment

Design judgment on a 1–10 scale. Weighted totals are out of 100.

| Criterion | Weight | A | B | C |
| --- | ---: | ---: | ---: | ---: |
| Professional credibility | 25% | 10 | 8 | 9 |
| Visual identity and originality | 20% | 9 | 9 | 9 |
| UX and navigation | 15% | 9 | 8 | 8 |
| Performance and simplicity | 15% | 9 | 9 | 9 |
| Mobile and Arabic experience | 10% | 9 | 8 | 9 |
| Consulting and recruitment conversion | 10% | 10 | 9 | 8 |
| Maintainability | 5% | 9 | 8 | 9 |
| **Weighted total** | **100%** | **93.5** | **84.5** | **87.5** |

Recommend A for the combined recruiter and consulting audience. C’s knowledge chapter would be the strongest addition to a hybrid if research and publishing are priorities. The owner selects the concept or hybrid before final implementation.
