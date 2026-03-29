# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

**Framework:** Next.js 14 with App Router (`app/` directory), React 18, TypeScript, Tailwind CSS.

**Deployment:** Railway.app via Nixpacks — the start command is `npm run start`, health check at `/`.

**Routing:** All routes live under `app/`. Each folder becomes a route segment; `page.tsx` is the route component, `layout.tsx` wraps children. The root layout (`app/layout.tsx`) loads local Geist fonts and applies them site-wide.

**Styling:** Tailwind utility classes throughout. Global CSS variables for light/dark theming (`--background`, `--foreground`) are defined in `app/globals.css`. Dark mode uses `dark:` Tailwind prefix classes.

**Path alias:** `@/*` resolves to the project root (e.g., `@/components/Foo` → `components/Foo.tsx`).

**Fonts:** Geist Sans and Geist Mono are self-hosted in `app/fonts/` and loaded via `next/font/local` in the root layout.

**Component convention:** Place shared components in `components/` (already included in Tailwind content scanning). Tailwind also scans `pages/` if that directory is added later.
