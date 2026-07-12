# Claude Code working rules for Freel Dev Kit

## What this project is

Internal Astro starter for building static client websites. Not a SaaS, CMS, or framework.
Business process lives in Notion. Only technical implementation lives here.
Two tiers: `menu` (480px digital menu) and `landing` (full-width landing page). Both render from `index.astro`.

## Core principle

Never sacrifice simplicity for future flexibility.

## Architecture

```
project/          → per-client config and content (edit per client)
src/core/         → reusable components and utilities (do not edit per client)
src/themes/       → CSS theme files (rarely edited)
src/types/        → TypeScript contracts
src/pages/        → page templates with dynamic section rendering
demos/            → reference demo configurations
```

## What to edit per client

- `project/manifest.ts` — all site configuration
- `project/content/*.json` and `*.md` — content
- `project/assets/` — logo, favicon, og-image, gallery/hero images. This is Astro's `publicDir` (see `astro.config.ts`), so any file dropped here is served from the site root with no imports — `project/assets/logo.svg` → `/logo.svg`, `project/assets/favicon.svg` → `/favicon.svg`. Reference it from the manifest (`business.logo: '/logo.svg'`) or content JSON (`gallery.json` entries).

## What NOT to edit per client

- `src/core/` components
- `src/themes/` CSS
- `src/types/` contracts
- `src/pages/index.astro`

## Rules

1. Do not add dependencies unless the platform or a small utility cannot solve the problem.
2. Do not introduce React, Vue, Svelte, or any frontend framework.
3. Do not build CMS, admin panel, database, authentication, or SaaS features.
4. Do not name components after specific niches (no PsychologyHero, CafeFooter).
5. Do not hardcode business content inside reusable components.
6. Content comes from `project/content/` files (JSON for structured data, Markdown for text).
7. The manifest (`project/manifest.ts`) is the single source of truth for configuration.
8. Sections render dynamically from `manifest.sections` array order.
9. Missing optional content must be handled gracefully (empty array = section not rendered).
10. All themes use system font stacks by default. Local font files can be added later.
11. Always run `pnpm typecheck` and `pnpm build` before considering work complete.
12. Commit after each phase or meaningful unit of work.
13. Do not create documentation files unless explicitly requested.
14. Prefer editing existing files over creating new ones.
15. Keep CSS in component `<style>` tags using CSS custom properties from themes.

## Commands

```bash
pnpm dev              # start dev server
pnpm build            # production build
pnpm typecheck        # type check
pnpm preview          # preview build
./scripts/use-demo.sh <name>  # switch demo
```

## Content file formats

| File | Format | Notes |
|------|--------|-------|
| services.json | `Service[]` | title, description, icon? |
| testimonials.json | `Testimonial[]` | name, role?, quote |
| benefits.json | `Benefit[]` | title, description |
| process.json | `ProcessStep[]` | step, title, description |
| trust.json | `TrustIndicator[]` | value, label |
| gallery.json | `GalleryItem[]` | src, alt, caption? |
| products.json | `ProductCategory[]` | name, note?, products[] with badge?, featured? |
| schedule.json | `ScheduleEntry[]` | day, hours |
| faq.md | Markdown | `## Question` then answer paragraph |
| about.md | Markdown | `# Title` (skipped) then paragraphs |

## Section IDs

`hero`, `trust`, `about`, `services`, `product-menu`, `benefits`, `process`, `gallery`, `testimonials`, `faq`, `contact`, `category-nav`, `featured-products`, `schedule`

## Theme presets

`professional` (system sans, sharp corners, soft shadow), `artisanal` (serif, rounded, warm card background and shadow), `bold` (monospace headings, no radius, hard offset "brutalist" shadow). Each preset sets its own `--color-card-bg`, `--border-width`, `--shadow-sm`/`--shadow-md`, and `--radius-*` in `src/themes/*.css` — a "make it feel more premium/soft/modern" request is usually answered by picking or nudging a preset, not by adding new per-client override fields.

## TypeScript

- Strict mode enabled
- Types in `src/types/`
- No unnecessary generics, factories, or type-level programming
- `resolveJsonModule: true` for JSON imports
- `demos/` excluded from typecheck
