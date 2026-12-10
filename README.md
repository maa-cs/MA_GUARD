# MA GUARD

Mohamed Ashraf’s bilingual cybersecurity portfolio. The current production site is served from GitHub Pages.

## Review the design concepts

Run `py -m http.server 8000 --bind 127.0.0.1` from the repository root, then open [the design lab](http://127.0.0.1:8000/design-lab/). A static server is sufficient. Use the switches in each concept to review Arabic and both themes.

| Preview | Direction |
| --- | --- |
| [Concept A](http://127.0.0.1:8000/design-lab/concept-a/) | Executive Authority |
| [Concept B](http://127.0.0.1:8000/design-lab/concept-b/) | Cyber Precision |
| [Concept C](http://127.0.0.1:8000/design-lab/concept-c/) | Strategic Editorial |

Shared prototype content and behavior live in `design-lab/lab.js`. Core portfolio copy comes from the existing English and Arabic catalogs. Theme tokens and layout variants are in `design-lab/lab.css`. Run `node --check design-lab/lab.js` for a syntax check.

See the [concept comparison](docs/design/design-concept-comparison.md), [architecture decision](docs/architecture/architecture-decision.md), [baseline audit](docs/audit/current-website-audit.md), and [recovery instructions](docs/backup-and-rollback.md). Gate A is the design selection. A later production release requires its own approval and must exclude the design lab and internal reports.
