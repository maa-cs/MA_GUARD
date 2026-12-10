# Architecture decision for Gate A

Recommend modular static HTML, CSS, and browser JavaScript for the approved design. Use semantic HTML for core sections, external catalogs or static generation for equivalent localized content, scoped design tokens, and small modules for filters, disclosure and theme controls. The prototypes use shared vanilla code and a separate stylesheet. For production, render essential text into HTML so reading and indexing work without JavaScript.

| Option | Quality and operations | Trade-off |
| --- | --- | --- |
| Static HTML, CSS, JavaScript | Small dependency footprint, direct keyboard semantics, predictable RTL and CSS themes, no build required on Pages or a future domain. CSS transitions and IntersectionObserver cover restrained motion. | Static HTML and translation catalogs need a clear ownership model and drift checks. |
| Astro | Static output and optional islands preserve crawlable content and make shared bilingual structures maintainable. RTL and theming remain CSS-level concerns. | Adds package maintenance, a build pipeline and explicit subpath/output configuration. Consider if knowledge publishing grows. |
| React, TypeScript, Vite | Strong typed components for complex state. LazyMotion can defer a minimal motion bundle. | Greater hydration/runtime footprint and supply-chain surface. Requires prerendering or equivalent for initial content, plus build and base-path handling. The prototype interactions do not justify it. |

All three can meet accessibility and portability requirements with suitable implementation. Native details and select controls reduce interaction complexity here. The preview uses a single palette token layer per design and theme, logical CSS, a responsive portrait and reduced-motion CSS. Keep a static output boundary that excludes development material. Use native CSS motion and defer viewport observers to sections that benefit in the selected design. [Motion LazyMotion documentation](https://motion.dev/docs/react-lazy-motion), [GitHub Pages documentation](https://docs.github.com/en/pages), [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
