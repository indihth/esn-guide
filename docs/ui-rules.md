# ESN IADT Global — UI rules

These rules describe the **default** site voice: retro editorial guide on paper. They do **not** apply to Sapphic Bar index demos (`guide-index.css`, `guide-index-sapphic.css`, `travel-sapphic.css`, `transport-index.html`, `transport-sapphic.html`, `index-sapphic.html`, `guide-galway-sapphic.html`). Those pages are a deliberate field-file variant.

## Foundations

| Token / pattern | Use |
|-----------------|-----|
| `--color-paper` | Page background; most surfaces stay paper or white |
| `--color-ink` + `--border-ink` | Structure: 3px ink borders define components |
| `--font-display` | Chapter titles, hero display type, short uppercase labels |
| `--font-heading` | Nav, buttons, kickers, UI chrome |
| `--font-body` | Paragraphs, lists, notes |
| Brand accents | Cyan / magenta / orange / green at **small** doses (tags, highlights), not large fields |

Tone: friendly student guide, not a sticker collage. Let typography, spacing, and rules carry hierarchy before decoration.

## Elevation: ink offset shadows

Hard shadows are `--shadow-sticker` (6px) and `--shadow-sticker-sm` (4px) — solid ink offsets, not soft blur. They read as **stickers** and add visual weight fast. **Default to no shadow**; add ink border only.

### Use harsh sticker shadow sparingly

At most **one or two** sticker-shadow elements in a viewport. Good fits:

- **Home hero** — layered photos / cutout that anchor the page
- **Chapter hero** — primary hero photo or title-card overlap (one focal piece)
- **Featured panel** — the main expandable section panel when open, or one highlighted card that is the clear primary action for that screen

### Do not use sticker shadow on

- Masthead nav **pills** (`masthead__nav`, drawer nav)
- **Buttons** and **chips** (`btn`, `resource-chip`, filter toggles, stamp badges)
- **Tags** on cards (`choice-card__tag`, `badge`, `guide-index-stamp` on index rows)
- **Routine content blocks** — steps, choice grids, stat rows, key-links, route cards, destination tiles
- **Icons** in section summaries (circular icon buttons)
- **Every** card in a grid — pick zero or one featured item, flat border for the rest

### Allowed alternatives

- `border: var(--border-ink)` + white or paper fill (preferred for pills and cards)
- Light depth only where needed: e.g. `box-shadow: 0 1px 2px rgba(28, 29, 79, 0.12)` for tape scraps (index demos only)
- Hover on primary **filled** CTAs: small `translate` is OK; avoid growing a 8px ink shadow on pills (see `.btn:hover` — treat as legacy, do not extend)

## Layout & components

- **Container** `--max-width` for guide body; heroes may bleed.
- **Sections** — heading + intro + blocks; avoid nesting many bordered boxes.
- **Accordions / index rows** — rules and type for hierarchy; shadow on the **open panel** only if it is the focal content block (optional).
- **Rotation** — at most one slight `rotate` per cluster (e.g. one polaroid), not every card.

## When adding CSS or HTML

1. New UI starts **flat**: ink border, no `--shadow-sticker*`.
2. If you need emphasis, use **color** (magenta fill on one CTA) or **size** (display type), not another shadow.
3. Before shipping, scan the page: if more than two elements use sticker shadow, demote the rest to border-only.
4. Sync tokens in [css/tokens.css](../css/tokens.css); do not invent one-off shadow values unless documented here.

## CSS entry points

- Tokens: [css/tokens.css](../css/tokens.css)
- Global: [css/base.css](../css/base.css), [css/components.css](../css/components.css)
- Guide chrome: [css/guide.css](../css/guide.css), [css/blocks.css](../css/blocks.css), [css/hero.css](../css/hero.css)