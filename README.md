# The Grill House

A cinematic, conversion-focused digital experience for a premium
steakhouse. Built with Next.js 15, TypeScript, Tailwind CSS, GSAP, Lenis,
and Framer Motion.

## Status

**Phase 1 — Foundation.** Architecture, design system, and tooling are in
place. No pages exist yet. See `docs/ROADMAP.md` for the phased build plan
and `docs/ARCHITECTURE.md` for the full technical/design rationale.

## Getting started

```bash
npm install
npm run dev
```

## Documentation

- `docs/ARCHITECTURE.md` — technical + design system architecture
- `docs/ROADMAP.md` — phase-by-phase build plan
- `docs/ACCESSIBILITY.md` — WCAG AA strategy
- `docs/PERFORMANCE.md` — Core Web Vitals / Lighthouse strategy
- `docs/SEO.md` — metadata + structured data strategy

## Design tokens

Single source of truth: `lib/design-tokens/*.ts`, consumed directly by
`tailwind.config.ts`. Never hardcode a color, spacing, or font value in a
component — extend the token first if something is missing.
