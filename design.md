# Apple — Style Reference
> Gallery wall at natural light — enormous type casts shadows on a white surface, color enters only as product.

**Theme:** light

Use this file as the design source of truth for future UI work in this workspace.

## Design Intent

The page should feel like a cool, luminous Apple product page: a gallery-white canvas, very large weight-700 headlines, feather-light supporting copy, image-led product storytelling, and color used sparingly. The background is `#f5f5f7`, cards and bands are `#ffffff`, and elevation is created only through surface contrast and 28px rounded geometry. Do not use card shadows.

Product imagery dominates each major section. UI chrome stays neutral. The only strong interactive color is CTA blue `#0071e3`; inline links use `#0066cc`.

## Tokens — Colors

| Name | Value | Token | Role |
|------|-------|-------|------|
| Ink | `#1d1d1f` | `--color-ink` | Primary text and headings |
| Graphite | `#707070` | `--color-graphite` | Secondary copy and captions |
| Slate | `#474747` | `--color-slate` | Tertiary copy |
| Ash | `#333333` | `--color-ash` | Icon strokes and secondary labels |
| Fog | `#f5f5f7` | `--color-fog` | Page canvas |
| Snow | `#ffffff` | `--color-snow` | Card and nav surface |
| Obsidian | `#000000` | `--color-obsidian` | Dark stage surface and dark CTA |
| Silver Mist | `#e8e8ed` | `--color-silver-mist` | Dividers and frosted controls |
| Azure | `#0071e3` | `--color-azure` | Primary CTA only |
| Cobalt Link | `#0066cc` | `--color-cobalt-link` | Inline links |
| Citrus Finish | `#dddc8c` | `--color-citrus-finish` | Product swatch only |
| Blush Finish | `#e8d0d0` | `--color-blush-finish` | Product swatch only |
| Indigo Finish | `#596680` | `--color-indigo-finish` | Product swatch only |
| Caution | `#b64400` | `--color-caution` | Warnings and callouts |

## Typography

Use SF Pro style system fallbacks:

```css
--font-sf-pro-display: "SF Pro Display", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-sf-pro-text: "SF Pro Text", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
```

Display headlines are the visual signature:

| Role | Size | Line Height | Letter Spacing |
|------|------|-------------|----------------|
| caption | 12px | 1.33 | -0.26px |
| body-sm | 14px | 1.43 | -0.04px |
| body | 17px | 1.47 | -0.1px |
| subheading | 20px | 1.4 | -0.2px |
| heading-sm | 24px | 1.29 | -0.36px |
| heading | 40px | 1.17 | -0.6px |
| heading-lg | 56px | 1.07 | -0.9px |
| display | 96px | 1.04 | -2.11px |

Rules:
- Use weight 700 for primary headlines at 56px and above.
- Use weight 300 or 400 for light supporting copy.
- Apply tighter negative tracking as type gets larger.
- Do not center-align body paragraphs longer than two lines.

## Spacing, Shape, Layout

- Base unit: 4px.
- Page max-width: 1200px.
- Section gap: 80-120px.
- Card padding: 28px.
- Feature card radius: 28px.
- Button radius: 999px.
- Global nav height: about 44px.
- Sticky product sub-nav height: about 52px.

## Components

### Primary Buy Button

Use only for the main action. `#0071e3` background, white text, 999px radius, 8px 16px padding, SF Pro Text 17px/400.

### Dark Pill Button

Use on dark or vivid product stages. Black background, white text, 999px radius.

### Text Link

Use `#0066cc`, no default underline, never as filled button background.

### Feature Cards

Cards are `#ffffff` on fog or `#f5f5f7` on white. Radius 28px. Padding 28px. No box-shadow. Create depth through surface value only.

### Global Navigation

Sticky top nav, `#f5f5f7` background, 44px height, 12px nav text, one primary CTA at the right.

### Product Sub-Nav

Sticky under global nav, white background, 52px height, 1px `#e8e8ed` bottom border, 14px links, active underline.

## Imagery

Product imagery should dominate. Use isolated compressor and motor product visuals on white/fog surfaces or dark showcase stages. Avoid lifestyle context, heavy decoration, UI gradients, and illustrative clutter. Product finish colors or gradients belong only to showcase backdrops or swatches, never UI chrome.

## Do

- Use `#f5f5f7` as the page canvas and `#ffffff` as card surface.
- Use 28px radius for feature cards.
- Reserve `#0071e3` for the primary CTA.
- Use large, tight, weight-700 headlines.
- Keep major sections image-led and spacious.
- Use color shifts between fog and white as section dividers.

## Don't

- Do not add box-shadows to cards or containers.
- Do not use blue for decorative elements.
- Do not use product finish colors as semantic UI accents.
- Do not place multiple filled pill CTAs side by side in one visual zone.
- Do not use positive tracking on display headlines.

## Quick CSS Tokens

```css
:root {
  --color-ink: #1d1d1f;
  --color-graphite: #707070;
  --color-slate: #474747;
  --color-ash: #333333;
  --color-fog: #f5f5f7;
  --color-snow: #ffffff;
  --color-obsidian: #000000;
  --color-silver-mist: #e8e8ed;
  --color-azure: #0071e3;
  --color-cobalt-link: #0066cc;
  --color-citrus-finish: #dddc8c;
  --color-blush-finish: #e8d0d0;
  --color-indigo-finish: #596680;
  --font-sf-pro-display: "SF Pro Display", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-sf-pro-text: "SF Pro Text", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --radius-cards: 28px;
  --radius-buttons: 999px;
  --page-max-width: 1200px;
}
```
