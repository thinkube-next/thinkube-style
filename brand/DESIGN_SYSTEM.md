# thinkube design system

## Identity
Use the single mark and lowercase outlined wordmark. For AI studio and trainer, keep the same mark and wordmark with **AI studio** or **trainer** beneath the wordmark. The full product name must be visible in application and documentation headers and screenshots. Use petrol on light backgrounds, porcelain on dark; turquoise highlights an action or a result, not a second colour inside the mark. Allow clear space; never stretch the mark.

| Brand value | Hex | Role |
|---|---|---|
| Petrol | #102F35 | primary mark, headings on light |
| Turquoise | #37D9BA | accent on dark |
| Porcelain | #EDF4F1 | light presentation surface, mark on dark |
| Graphite | #142326 | dark work surface |

Application surfaces are subdued; light content uses #F7F9F8 and white panels, dark content uses graphite and #192B2E panels. Use the darker teal #076B5D for contrast on light backgrounds. State colours communicate status independently of brand. Use semantic roles, not hardcoded colours. Leave neutral comparison series neutral; the categorical and diverging data scales remain available.

## Application UI
- Poppins for UI, compact labels and controls, JetBrains Mono for code. Fraunces is for editorial titles and text rather than dense IDE panels.
- Thin separators, square corners and quiet navigation. Use an action header with hamburger at the left of the logo; product identification remains visible even when the sidebar is collapsed.
- Sketch area icons for the major capabilities: open AI nodes, curly brackets for editor, deployment, data, infrastructure, security, observability, application and documentation. Use the shared interface sketches for commands, status, navigation and extension icons. Provide accessible labels on icon-only controls.
- Preserve operational visibility: the IDE can compose the same components for agent activity, service health, logs and jobs. This change does not remove Control or change its backend.

## Documentation
Import `thinkube-style/styles.css` and `thinkube-style/documentation.css`. Render `TkDocumentationLayout` with product, version, contents and actions. Its compact reading column uses Fraunces for title and body (18px/1.4) and Poppins for headings, menu and UI; the menu is a thin left rail on wide screens and a hamburger-controlled panel otherwise. Supply real navigation links and caller-owned routing. Do not copy the prototype content into documentation as product facts.

## Presentations and video
Import `thinkube-style/styles.css` and `thinkube-style/presentation.css`. The `tk-slide` class establishes a 16:9 canvas; `data-tone="dark"` selects graphite. Use `tk-slide-inner` and `tk-slide-grid`, Fraunces headings, Poppins labels, `tk-slide-metric` for one highlighted result, and `tk-slide-footer` for a source and page number. Use native editable charts in presentation tools, with direct labels, named units and visible qualifications. Do not use the chart accent as body text; use the contrast-safe slide accent instead.

`public/media/thinkube-video-opening.mp4` is the approved silent 5.6-second opener. The style guide demonstrates the brand family, area iconography, documentation, presentation and video. The package exports the CSS and assets for downstream use.

## Consumer migration
1. Upgrade the dependency from the reviewed branch; rebuild the package with `npm run build:lib`.
2. Remove old hardcoded colours and copied logo variants; use the canonical tokens and `TkProductLogo`.
3. Import the documentation/presentation styles only where required. Poppins, Fraunces and JetBrains Mono are bundled under the OFL; remove duplicate font imports once verified.
4. Configure `product` in the relevant header/layout and use product-specific documentation headers.
5. Check every consumer in both themes, at mobile and desktop widths, including status labels, screenshot product identity, high-density editor views and agent activity. Rebuild the style-guide app with `npm run build`.

This repository is the shared source of truth. Consumer repositories, IDE syntax theme, JupyterLab theme and deployed applications must be migrated and verified separately. No Control backend or agent behavior is changed here.

## Interface sketches and arrows
Import named drawings from `thinkube-style/components/sketch` or call `sketchIcon(name)` with a kebab-case name for a dynamic extension. Unknown names render the puzzle drawing. Use 16, 20 or 24 px and inherit the surrounding text colour. Keep the approved area sketches for capabilities. Add drawings in `brand/sketch.mjs`, then run `node brand/build_icons.mjs`. Legacy SVG paths remain available.

Import `TkArrow` from `thinkube-style`. Use straight, curve and elbow connectors for workflows, sweep and loop for annotations. Set direction (right, down, left, up), heads (start, end, both, none), length, signed bend, weight and dashed. Use a negative bend to mirror the route. Choose a short named arrow or chevron for compact navigation. The style guide at `/arrows` exports standalone SVGs.
