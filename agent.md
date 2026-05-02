# Agent Instructions

## Design Source of Truth

For all future design-related requests in this workspace, use `design.md` as the primary design reference.

Before creating or modifying UI, read and apply the design system in `design.md`, including:
- Apple-style color roles and surface hierarchy
- Typography rules and font fallback guidance
- Button, card, navigation, product-section, and feature styling
- Layout, spacing, radius, depth, and responsive behavior
- Do's and Don'ts

## Implementation Rules

- Treat `design.md` as the default design system unless the user explicitly overrides it.
- Preserve the fog canvas, white card surfaces, 28px card radius, 999px CTA pills, no-shadow elevation model, tight display tracking, and sparse `#0071e3` CTA usage.
- Use documented substitutes for proprietary fonts when needed.
- Do not introduce unrelated visual styles, gradients, or generic accent colors unless requested.
- When a request is ambiguous, choose the option most consistent with `design.md`.

## Current Project Context

This workspace contains a Next.js App Router landing page for `Samsung compressor AI Hub`.

Key files:
- `app/page.js`: landing page content and section structure
- `app/content.js`: static content arrays and default app form state
- `app/components/*.js`: repeated landing UI components
- `app/globals.css`: design tokens, layout, responsive styling
- `app/layout.js`: root layout and metadata
- `public/assets/generated/*.png`: locally generated bitmap assets for AI Hub, compressor families, motor extension, and app cards
- `README.md`: project summary, run commands, verification notes

## Current Page Structure

The current `app/page.js` page is a single-page landing experience with anchored navigation and four primary sections:

1. `#hero`
   - Top-level hero for `Samsung C&M AI Hub`.
   - Message: compressor and motor business intelligence unified with AX.
   - Uses `/assets/generated/hero-samsung-photo.png`.
   - Primary CTA links to `#apps`.

2. `#apps`
   - AI app card-news style grid.
   - Static seed cards are defined in `workflowCards`.
   - Current seed apps: `Spec Navigator`, `RFQ Brief Builder`, `Claim Insight`, `Motor Match`.
   - Cards without `href` render as static cards.
   - Cards with `href` render as external links.
   - Each card has a launch icon button that opens the app creation modal.
   - The modal collects app name, IP/link, intro, usage, author, and optional local image.
   - Submitted cards are held in client state through `createdCards`; they are not persisted after refresh.

3. `#families`
   - Samsung compressor summary / product knowledge map.
   - Heading copy: `공식 랜딩의 흐름을 고객, 시장, 메시지 관점에서 재정리한 제품 지식 맵.`
   - Uses `familyOverviewCards` to summarize public Samsung compressor page structure:
     - `제품 포트폴리오`
     - `Unitary 적용처`
     - `Special for Reciprocating`
   - Uses reference images under `public/assets/references/`.
   - Includes `applicationHighlights` under `What matters for C&M` to translate product-family pages into C&M-relevant customer, market, and message points.

4. `#resources`
   - Public source link list defined in `sourceLinks`.
   - Keeps the page transparent about Samsung public pages used for terms and structure.
   - States that page images are local generated PNG assets, not copied external images.

Global navigation:
- `.globalNav`: primary sticky navigation with `AI Hub`, `Apps`, `Products`, `Resources`, and `시작하기`.
- `.productNav`: secondary page-section navigation with `Samsung C&M AI Hub`, `AI apps`, `Products`, and `Sources`.

Current data ownership:
- `workflowCards`, `familyOverviewCards`, `applicationHighlights`, and `sourceLinks` are plain arrays in `app/content.js`.
- `app/page.js` owns client state and assembles the page sections.
- `app/components/AppCard.js` keeps card launch buttons separate from external links to avoid nested interactive elements.
- There is no backend, database, or persistence layer.

## Development Rules

- Use Next.js App Router conventions already present in `app/`.
- Keep landing page content in Korean unless the user asks otherwise.
- Keep visual assets local under `public/assets/` when they are referenced by the app.
- Prefer project-owned SVG or generated bitmap assets over copying external branded images.
- If using external public resources, cite or list them in `README.md` or the page's resource section.
- After meaningful changes, run `npm run build` when feasible.
- Always use port `3001` for the local dev server: `http://localhost:3001` or `http://127.0.0.1:3001`.

## Known Notes

- The current landing image set is locally generated bitmap imagery, not copied Samsung imagery.
- `npm audit --omit=dev` may report a moderate `postcss` advisory through the latest Next.js dependency tree. Do not run `npm audit fix --force` blindly because it can propose downgrading Next to an old breaking version.
