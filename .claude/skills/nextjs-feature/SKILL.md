---
name: nextjs-feature
description: Add or change pages, layouts, components and backend calls in this Next.js App Router project - route files in app/, reusable UI in src/components, shadcn/ui and Tailwind styling, Server vs Client Components, and API access to the NestJS backend through NEXT_PUBLIC_API_URL. Use when adding or changing UI, routes or data fetching in this frontend.
license: MIT
---

# Adding a feature to this Next.js app

## Where code goes

- Routes, layouts, `loading.tsx`, `error.tsx` and metadata live in `app/`. A page only composes components; it holds no markup-heavy logic.
- Reusable UI goes in `src/components/`, grouped by feature (`src/components/home/hero.tsx`). `src/components/ui/` is shadcn/ui output: add with `npx shadcn@latest add <name>`, don't hand-write.
- Static configuration goes in `src/config/`. Utilities and all backend calls go in `src/lib/` or a focused feature module.
- Import with the `@/*` alias (maps to `src/`).

## Components

- Default to Server Components. Add `"use client"` only for state, effects, event handlers or browser APIs, and keep that boundary as low in the tree as possible.
- Style with Tailwind and shadcn/ui; merge classes with `cn()` from `@/lib/utils`. Design tokens live in `app/globals.css`.
- Use `next/link` for internal routes and a plain `<a rel="noopener noreferrer">` for external links. Use `next/image` and `next/font`.
- Accessibility is required: semantic elements, labelled controls, keyboard operation, useful alt text.

## Talking to the backend

- The NestJS backend is in `../node-base-project` (port 3000). Read its URL from `NEXT_PUBLIC_API_URL`; never hard-code it.
- Fetch in Server Components where possible. Wrap `fetch` in a typed function in `src/lib/` and validate or narrow the response; avoid `any`.
- Never put secrets in `NEXT_PUBLIC_` variables.

## Before finishing

Run `npm run typecheck` and `npm run lint`, and report the results.
