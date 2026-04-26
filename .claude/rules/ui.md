# UI & Design System Rules

1. All colors from `packages/ui/src/tokens` — never ad-hoc hex values
2. Use `cn()` helper for conditional class merging
3. Spacing follows 4px grid (Tailwind spacing scale)
4. Cards: white bg, subtle shadow, 8px radius, max 1 badge
5. No gradient backgrounds, no glow effects, no heavy shadows
6. Typography: Inter for UI, Source Serif 4 for editorial headings
7. Components in `packages/ui` have NO domain logic
8. Admin uses same design tokens as public site (consistent brand)
9. Mobile-first responsive design
10. Test interactive components with Testing Library
