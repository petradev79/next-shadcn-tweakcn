# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with Turbopack (http://localhost:3000)
npm run build    # Production build with Turbopack
npm run start    # Start production server
npm run lint     # Run ESLint
```

There are no tests in this project.

To add shadcn components:
```bash
npx shadcn@latest add <component-name>
```

## Architecture

This is a **Next.js 15 App Router** project using **Tailwind CSS v4** and **shadcn/ui** (new-york style).

### Routes

- `/` — Marketing landing page composed of sequential section components: `HeroSection`, `FeaturesOne`, `LogoCloud` (customers), `IntegrationsSection`
- `/dashboard` — Admin dashboard with `SectionCards`, `ChartAreaInteractive`, and `DataTable` (fed from `data.json`)

### Global Layout (`src/app/layout.tsx`)

Every route is wrapped in:
1. `ThemeProvider` (next-themes, supports `system`/`light`/`dark`)
2. `SidebarProvider` with CSS custom property overrides for sidebar and header dimensions
3. `AppSidebar` (collapsible offcanvas sidebar with nav sections)
4. `SiteHeader` (top bar inside `SidebarInset`)

### Component Organization

- `src/components/ui/` — shadcn/ui primitives (never edit manually; regenerate via CLI)
- `src/components/motion-primitives/` — Framer Motion wrappers (`TextEffect`, `AnimatedGroup`, `InfiniteSlider`, `ProgressiveBlur`)
- `src/components/*.tsx` — Page-level sections and layout components
- `src/lib/utils.ts` — Exports `cn()` (clsx + tailwind-merge)
- `src/hooks/use-mobile.ts` — `useIsMobile()` hook (breakpoint: 768px)

### Styling

Tailwind v4 is configured via CSS-only (`@import "tailwindcss"` in `globals.css`). No `tailwind.config.js` exists. Theme tokens use **oklch color values** and are defined as CSS custom properties in `globals.css` under `:root` and `.dark`. The active theme is **Violet Bloom** (generated via tweakcn). Custom `--spacing: 0.2rem` base unit affects all spacing utilities.

Fonts are declared via CSS variables (`--font-sans`, `--font-serif`, `--font-mono`) and mapped in `@theme inline`.

### Icons

- `@tabler/icons-react` — used in sidebar navigation (`Icon*` prefix)
- `lucide-react` — used in page/section components

### MCP Server

A shadcn MCP server is configured in `.mcp.json` via `npx shadcn@latest mcp`, enabling Claude Code to query the shadcn component registry directly.

### Image Domains

`next.config.ts` allows remote images from `ik.imagekit.io` and `html.tailus.io`.