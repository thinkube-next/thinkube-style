# thinkube brand assets

The master artwork is in `artwork/master.svg`. It is the approved custom mark and lowercase outlined wordmark, not a font substitution. All product lockups reuse it: only the outlined product descriptor changes. The area symbols in `artwork/sketch/` use a 32 × 32 open, single-colour contour. Interface actions use the 24-unit drawings in `sketch.mjs`. Legacy service and character names remain valid, without their old hexagon frame.

## Regenerating

Run from the repository root:

```fish
python3 brand/build_logo.py
node brand/build_icons.mjs
node brand/build_palette.mjs
npm run test:brand
```

The generators write `public/icons/`, `lib/brand-icons.ts`, `lib/brand-assets.ts`, and the CSS/TypeScript palette. The logo generator accepts `--color` and `--out`; the icon generator accepts those options too. Use the SVGs as supplied, or tint the monochrome marks via CSS masks. Preserve the master paths exactly.

`TkBrandIcon` keeps existing names and sizing; core artwork is embedded in the package, while sketch, legacy and character assets remain available under `/icons/` (copy `public/icons/` into the consumer's public assets). `TkProductLogo` supplies the exact family lockups, with product values `thinkube`, `ai-studio`, and `trainer`.

For typefaces, see `../fonts/` and their respective OFL licences. Poppins and Fraunces are separate from the custom wordmark. Lucide source files retain their ISC licence. The legacy character-outline generator uses Quicksand; it is not the brand wordmark font.

See [Design system](DESIGN_SYSTEM.md).
