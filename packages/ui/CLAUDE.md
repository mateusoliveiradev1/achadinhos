# CLAUDE.md — packages/ui

## Purpose
Design system and shared UI components for the Vitrio brand.

## Responsibilities
- Design tokens (colors, typography, spacing, radius, shadows)
- `cn()` class merging utility
- Shared React components (no domain logic)

## Boundaries
- NO domain logic, NO imports from core/db/api
- Components are purely visual — data comes from props
- Uses Tailwind CSS + CVA for styling

## Rules
- All colors from tokens — never ad-hoc hex values
- Spacing follows 4px grid
- Cards: subtle shadow, 8px radius, max 1 badge
- No gradients, no glow effects, no heavy shadows
- Mobile-first responsive design
