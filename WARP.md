# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Key commands

Project uses Next.js (App Router) with TypeScript and npm.

- Install dependencies (first-time setup): `npm install`
- Run development server: `npm run dev`
  - Serves the app at http://localhost:3000
- Production build: `npm run build`
- Run production server (after build): `npm start`
- Lint the entire project: `npm run lint`
- Lint a single file (example): `npx eslint src/components/LoginPage.tsx`

Tests are not configured yet (there is no `test` npm script and no test files), so add a test runner (e.g. Jest/Vitest/Playwright) before expecting test commands to work.

## High-level architecture

### Framework, layout, and routing

- Framework: Next.js 16 App Router with TypeScript and React.
- Source root: `src/` with a [Next.js "src" directory](https://nextjs.org/docs/app/building-your-application/routing#the-src-directory) layout.
- App router root: `src/app`.
  - `src/app/layout.tsx` defines the root HTML skeleton and imports global styles from `./globals.css`.
  - `src/app/globals.css` contains project-wide Tailwind-based styling.
- Entry route:
  - `src/app/page.tsx` is a server component that immediately calls `redirect('/login')` from `next/navigation`, making `/login` the effective landing page.
- Login route:
  - `src/app/login/page.tsx` renders the `LoginPage` client component from `src/components/LoginPage.tsx`.

### Styling and design system

- Tailwind CSS v4 is wired through PostCSS in `postcss.config.mjs` using the `@tailwindcss/postcss` plugin.
- Reusable UI primitives live in `src/components/ui/` (e.g. `button.tsx`, `card.tsx`, `input.tsx`, etc.).
  - Components follow a shadcn-style pattern: variants defined via `class-variance-authority` and composed using the `cn` utility.
  - `src/lib/utils.ts` defines `cn(...inputs)` which merges class names using `clsx` and `tailwind-merge`.
- Screens like `LoginPage` compose these primitives with Tailwind utility classes and `framer-motion` animations.

### Authentication and Supabase integration

Authentication is handled via Supabase and a Next.js Server Action, with a clear separation between client- and server-side Supabase clients.

- Supabase clients:
  - `src/lib/supabaseClient.ts`
    - Creates a browser-safe client using `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
    - Intended for use in client components or non-privileged calls.
  - `src/lib/supabaseServerClient.ts`
    - Creates a server-only client using `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
    - Intended for privileged server operations, such as login and user lookup.
- Login flow:
  - `src/app/actions/auth.ts` defines `loginAction(email, password)` as a **server action** (file is marked with `"use server"`).
    - Uses `supabaseServerClient.auth.signInWithPassword` to authenticate the user.
    - After sign-in, looks up the corresponding row in the `users` table by `supabase_uid`.
    - On success, sets three cookies via `next/headers`' `cookies()` API:
      - `sb_access_token` — Supabase session access token (httpOnly).
      - `user_role` — stringified role from the `users` table, used for role-based routing.
      - `sb_expires_at` — session expiry timestamp, for middleware or future checks.
    - Returns an object of the form `{ success, session, user }` or `{ error }` for the client to consume.
- Client-side login UX:
  - `src/components/LoginPage.tsx` is a `"use client"` component that:
    - Uses `useRouter()` from `next/navigation` to perform client-side redirects.
    - Submits the login form via the `action={handleLogin}` pattern, where `handleLogin` calls `loginAction` with `FormData` extracted `email` and `password`.
    - Displays error messages returned from the server action and a loading state while the action is in-flight.
    - Redirects based on `res.user.role`:
      - `"reseller"` → `/reseller/dashboard`
      - Any other role → `/admin/dashboard`

When extending authentication or building protected pages, reuse `supabaseServerClient` in server components / actions and rely on the cookies set by `loginAction` for role and session awareness.

### Navigation and role-based UX

- `src/components/naviagetion.ts` (note the filename spelling) centralizes role-based navigation configuration.
  - Exports:
    - `type NavItem = { title: string; href: string; icon: LucideIcon }`.
    - `type Role = "admin" | "reseller"`.
    - `navigation: Record<Role, NavItem[]>` describing routes and Lucide icons for each role.
  - Admin navigation includes items like `/admin`, `/admin/users`, `/admin/resellers`, `/admin/credits`, `/admin/content`, `/admin/library`, `/admin/settings`.
  - Reseller navigation includes `/reseller`, `/reseller/customers`, `/reseller/plans`, `/reseller/credits`, `/reseller/settings`.
- `src/components/Sidebar.ts` currently exists but is effectively a stub; it is the natural place to render navigation using the `navigation` map above.

When building dashboards or sidebars, import `navigation` and `Role` from `src/components/naviagetion.ts` to ensure route and icon choices stay in sync across the app.

### Routing and role-driven redirects

- Landing flow:
  - User lands on `/` → `src/app/page.tsx` triggers a server-side redirect to `/login`.
  - After a successful login via `LoginPage` + `loginAction`, the client-side router redirects based on `user.role`.
- Future extension points:
  - Protected routes under `/admin/**` and `/reseller/**` should read the `user_role` cookie and/or query Supabase to enforce access control.
  - Middleware or server components can inspect `sb_access_token` and `sb_expires_at` for session validation.

### TypeScript and module resolution

- `tsconfig.json` configures module resolution for a Next.js + React 19 project.
- Important path alias:
  - `@/*` → `./src/*`
  - This is used throughout the app (e.g. `"@/components/LoginPage"`, `"@/lib/utils"`, `"@/app/actions/auth"`).
- When adding new modules under `src/`, prefer importing them via the `@/` alias to avoid deep relative paths.

### Linting

- `npm run lint` runs `eslint` using the Next.js ESLint configuration (`eslint-config-next`).
- Common lint flows:
  - Lint entire project before committing: `npm run lint`.
  - Lint a specific file: `npx eslint path/to/file.tsx`.
- There is no custom `.eslintrc` file; behavior is driven by the default Next + ESLint integration and installed dependencies.
