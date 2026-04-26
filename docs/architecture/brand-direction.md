# Vitrio — Brand Direction & Design System

## Brand Essence

Vitrio = curadoria inteligente. The name evokes clarity (like glass/vitrine) and discovery.

## Brand Attributes

- **Curadoria** — every product is there for a reason
- **Clareza** — no visual noise, no gimmicks
- **Confiança** — mature, trustworthy, consistent
- **Inteligência** — smart shopping, not just deals
- **Elegância funcional** — beauty that serves purpose

## Tone of Voice

| Quality | Description |
|---------|-------------|
| Clarity | Direct, no jargon, no fluff |
| Confidence | Assertive without arrogance |
| Warmth | Helpful and human, not robotic |
| Intelligence | Informed, not salesy |
| Objectivity | Facts over hype |

## Visual Direction

### Color System

**Brand Accent — Indigo**
- Primary: `#6366f1` (indigo-500) — sophisticated, editorial, trust
- Used sparingly: CTAs, active states, accents
- Never: backgrounds, large surfaces

**Neutral — Warm Stone**
- Background: `#fafaf9` (stone-50)
- Surface: `#ffffff`
- Text: `#1c1917` (stone-900)
- Muted: `#78716c` (stone-500)
- Border: `#e7e5e4` (stone-200)

**Semantic Colors**
- Success/Discount: `#10b981` (emerald)
- Warning: `#f59e0b` (amber)
- Error: `#ef4444` (red)

### Typography

- **UI**: Inter — clean, professional, excellent legibility
- **Editorial headings**: Source Serif 4 — warmth, credibility, editorial feel
- **Code/data**: JetBrains Mono

### Spacing

4px base grid. Every spacing value is a multiple of 4.

### Radius

- Default: 6px (subtle, mature)
- Cards: 8px
- Modals/popovers: 12px
- Pills/badges: full

### Shadows

Minimal. Cards use `0 1px 3px rgba(0,0,0,0.04)`. Hover state adds depth subtly.

## Component Guidelines

### Product Cards
- Clean, white background
- Single badge max (discount OR featured, never both)
- Price prominent, original price muted with strikethrough
- No glow, no excessive borders

### Filters
- Collapsible sidebar on desktop, bottom sheet on mobile
- Checkbox groups, range sliders
- Clear all + active filter pills

### Admin Tables
- Dense but readable
- Sortable columns
- Status badges with semantic colors
- Row actions on hover/click

## What to Avoid

- ❌ Gradient backgrounds
- ❌ Glowing effects
- ❌ Multiple badges per card
- ❌ Carnival-style promotions
- ❌ Heavy shadows everywhere
- ❌ Generic hero sections
- ❌ Template-looking layouts
- ❌ AI-generated aesthetics
