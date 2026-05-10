# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Monorepo Structure

npm workspaces monorepo with two apps and two shared packages:

- `apps/backend` — Next.js 16 + Payload CMS 3.x (headless CMS, REST/GraphQL API, admin UI)
- `apps/frontend` — Expo 55 (React Native 0.82 + Web) app with Gluestack UI v3, NativeWind, Expo Router
- `packages/api` — Shared REST client (`ky`), auth logic, and token storage (via `expo-secure-store`)
- `packages/types` — Payload-generated shared TypeScript types

All commands below should be run from the **monorepo root** unless noted.

## Commands

### Root

```bash
npm install              # Install all workspace dependencies
npm run dev:backend      # Start backend dev server at http://localhost:3000
npm run dev:frontend     # Start Expo dev server (iOS/Android/Web)
npm run generate:types   # Regenerate Payload TypeScript types after collection changes
npm run test             # Run backend tests
```

### Backend (`apps/backend`)

```bash
npm run dev              # Start dev server at http://localhost:3000
npm run devsafe          # Clean .next cache then start dev
npm run build            # Production build
npm run start            # Serve production build
npm run test             # Run all tests (integration + e2e)
npm run test:int         # Vitest integration tests (tests/int/)
npm run test:e2e         # Playwright e2e tests (tests/e2e/)
npm run lint             # ESLint
npm run generate:types   # Regenerate Payload TypeScript types
npm run generate:importmap  # Regenerate Payload admin import map
```

### Frontend (`apps/frontend`)

```bash
npm run dev              # Start Expo (opens QR code / simulator)
npm run ios              # Run on iOS simulator
npm run android          # Run on Android emulator
npm run web              # Run in browser (expo start --web)
npm run lint             # Expo lint
```

## Architecture

### Backend

- **Next.js App Router** (v16) with two route groups:
  - `(payload)/` — Payload CMS admin panel and API routes
  - `(frontend)/` — Public-facing pages
- **Payload CMS** (v3) runs as a Next.js plugin; config lives in `src/payload.config.ts`
- **Database**: PostgreSQL via `@payloadcms/db-postgres`
- **Collections** in `src/collections/`: `Users` (auth-enabled), `Posts` (blog posts), `Media` (uploads with resizing)
- **Rich text**: `@payloadcms/richtext-lexical`
- **Path alias**: `@/*` maps to `src/*`; `@payload-config` maps to `src/payload.config.ts`
- **Types output**: `payload generate:types` writes to `packages/types/src/payload-types.ts`
- **Node requirement**: `^18.20.2 || >=20.9.0`

After modifying any collection schema, run `npm run generate:types` from the root to regenerate `packages/types/src/payload-types.ts`.

### packages/api

- `apiClient.ts` — `ky` instance with `Authorization` header injection from stored token
- `auth.ts` — `login()`, `logout()`, `getMe()` against Payload's REST endpoints
- `tokenStorage.ts` — `expo-secure-store` wrapper for JWT persistence
- Consumed by `apps/frontend`; `expo-secure-store` is a peer dep (optional for non-Expo consumers)

### Frontend

- **Expo Router** (v55) file-based routing under `app/`
  - `app/(auth)/login.tsx` — Login screen
  - `app/(app)/index.tsx` — Authenticated home screen
  - `app/(app)/posts/` — Posts list, detail (`[id]`), and new post screens
  - `app/(app)/users/` — Users list, detail (`[id]`), and new user screens
- Tailwind CSS via NativeWind v4 for cross-platform (web + React Native) styles
- Import alias `@/*` maps to repo root of the frontend app; configured via Babel `module-resolver`
- `components/ui/` — Gluestack UI v3 components; `components/custom/` — app-specific components
- `hooks/`, `lib/`, `constants/` — utilities and shared values
- **State management**: Zustand stores in `stores/` with `expo-secure-store` persistence
  - `authStore.ts` — authenticated user and hydration state
  - `postsStore.ts` — posts cache and actions
  - `usersStore.ts` — users cache and actions
  - `storage.ts` — Zustand storage adapter for `expo-secure-store`
- **Data fetching**: `@tanstack/react-query` for server state
- Animations via `@legendapp/motion`; accessible primitives via `react-aria` + `react-stately`
- Drawer navigation via `@react-navigation/drawer`; variant utilities via `tailwind-variants`

### Testing

- Integration tests: Vitest + JSDOM + React Testing Library, files match `*.int.spec.ts`
- E2E tests: Playwright (Chromium), files match `*.e2e.spec.ts`; Playwright auto-starts the dev server

## Environment Setup

Copy `.env.example` to `.env` in each relevant workspace:

```bash
# Backend
DATABASE_URL=postgresql://user:password@localhost:5432/apex
PAYLOAD_SECRET=change_me_in_production

# Frontend — prefix all public vars with EXPO_PUBLIC_
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

## Payload CMS Skill

The backend has a Payload CMS skill with detailed docs. When working on Payload collections, hooks, or access control, read `apps/backend/.claude/skills/payload/SKILL.md` first.
