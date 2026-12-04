# Project Lucia

A minimal, modular starting point using Next.js App Router, React, strict TypeScript, and Tailwind CSS 4. The home and event pages are placeholders with shared navigation.

## Getting started

Use Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows with PowerShell script restrictions, use `npm.cmd` in place of `npm`.

## Structure

```text
src/
  app/                 Routes, root layout, and global styles
  components/
    ui/                Shared UI primitives
    layout/            Shared page shells and navigation
  features/            Feature-specific components and logic
  config/              Shared application configuration
  content/             Static copy and content data
  hooks/               Reusable client-side hooks
  lib/                 Shared utilities and service integrations
  types/               Types shared across features
public/                Static assets
tests/                Future automated tests
```

Empty folders contain `.gitkeep` files so the structure survives a clone. Remove them when adding real files.

## Building on the starter

- Replace the home placeholder in `src/app/page.tsx`; add other pages with `src/app/<route>/page.tsx`. Give each page a metadata title and one `<main>`.
- Add new destinations to `src/config/routes.ts`. Entries appear in the footer in declaration order; set `header: true` to also include them in the header. Set `external: true` for links outside the site, which do not need a local page.
- Keep route files thin. Put feature-specific implementation in `src/features/<feature>/`, with its components, logic, and types together.
- Move code into shared folders only when multiple features need it. Import source files through the `@/` alias.
- Components are server components by default. Add `"use client"` only where browser APIs, state, or effects are required.
- Update site metadata in `src/config/site.ts`. Add design tokens and global styles in `src/app/globals.css`; Tailwind is already wired up.
- Keep secrets in `.env.local`, which Git ignores. Only use `NEXT_PUBLIC_` for values intended to be public.
- Add behavior-focused tests with new features and wire their runner into `npm run check` when introduced.

No event content, artwork, finished UI, backend services, or authentication is included.

## Verification

```sh
npm run check
npm run build
npm start
```

`check` runs ESLint and TypeScript validation. GitHub Actions runs both checks and a production build on pushes and pull requests.

Read the installed Next.js guides in `node_modules/next/dist/docs/` before changing framework code, as required by `AGENTS.md`. Dependency versions and existing Babel overrides are retained from the foundation.
