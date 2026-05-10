# Apex

> A production-grade full-stack monorepo — headless CMS backend with a universal iOS / Android / Web app from a single React Native codebase.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Payload CMS](https://img.shields.io/badge/Payload_CMS-3-blue?logo=payloadcms)
![Expo](https://img.shields.io/badge/Expo-55-000020?logo=expo)
![React Native](https://img.shields.io/badge/React_Native-0.82-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript)
![Zustand](https://img.shields.io/badge/Zustand-persisted-orange)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-v5-ff4154?logo=reactquery)

---

## What's inside

A two-app monorepo sharing typed contracts end-to-end:

| | |
|---|---|
| `apps/backend` | Next.js 16 + Payload CMS 3 — headless CMS, REST & GraphQL API, admin panel, PostgreSQL |
| `apps/frontend` | Expo universal app — one codebase for iOS, Android, and Web |
| `packages/api` | Shared `ky` REST client with automatic JWT injection |
| `packages/types` | Auto-generated TypeScript types from Payload collections |

No type drift. Schema changes in the backend propagate to the frontend via `npm run generate:types`.

---

## Stack

### Backend
- **[Next.js 16](https://nextjs.org)** App Router with two route groups: Payload CMS and public-facing pages
- **[Payload CMS 3](https://payloadcms.com)** as a Next.js plugin — collections, access control, rich text (Lexical), media with resizing
- **PostgreSQL** via `@payloadcms/db-postgres`
- REST at `/api/<collection>` · GraphQL at `/api/graphql` · Admin at `/admin`

### Frontend (universal)
- **[Expo 55](https://expo.dev)** + **React Native 0.82** — one codebase, three targets (iOS · Android · Web)
- **[Expo Router](https://expo.github.io/router)** — file-based routing, typed navigation, deep linking out of the box
- **[Zustand](https://zustand-demo.pmnd.rs)** — lightweight global state persisted to device storage via `expo-secure-store`
- **[TanStack Query v5](https://tanstack.com/query)** — server state, background refetching, cache invalidation
- **[NativeWind v4](https://www.nativewind.dev)** — Tailwind CSS for React Native, identical classes on web and native
- **[Gluestack UI v3](https://gluestack.io)** — accessible, themeable component primitives
- `react-aria` / `react-stately` · `@react-navigation/drawer` · `@legendapp/motion`

---

## Project structure

```
apps/
  backend/
    src/
      collections/        Users, Posts, Media
      payload.config.ts
  frontend/
    app/
      (auth)/login.tsx
      (app)/
        index.tsx
        posts/            list · [id] · new
        users/            list · [id] · new
    stores/               authStore · postsStore · usersStore
    components/
      ui/                 Gluestack UI v3 primitives
      custom/             app-specific components
packages/
  api/                    apiClient · auth · tokenStorage
  types/                  payload-types.ts (auto-generated)
```

---

## Getting started

### Prerequisites
- Node.js `^18.20.2` or `>=20.9.0`
- PostgreSQL (local or Docker)

### Setup

```bash
# 1. Install all workspace dependencies
npm install

# 2. Configure the backend
cp .env.example apps/backend/.env
# Set DATABASE_URL and PAYLOAD_SECRET in apps/backend/.env

# 3. Start the backend
npm run dev:backend
# → API:   http://localhost:3000/api
# → Admin: http://localhost:3000/admin

# 4. Start the frontend (new terminal)
npm run dev:frontend
# → iOS / Android / Web via Expo
```

On first run, open `http://localhost:3000/admin` to create the initial admin user.

---

## Commands

### Monorepo root

```bash
npm run dev:backend       # Start backend dev server
npm run dev:frontend      # Start Expo dev server
npm run generate:types    # Regenerate TypeScript types from Payload schema
npm run test              # Run all backend tests
```

### Backend

```bash
npm run dev               # Dev server
npm run devsafe           # Clean .next cache, then dev
npm run build             # Production build
npm run test:int          # Vitest integration tests
npm run test:e2e          # Playwright e2e tests
npm run lint              # ESLint
npm run generate:types    # Regenerate Payload types
npm run generate:importmap  # Regenerate Payload admin import map
```

### Frontend

```bash
npm run ios               # iOS simulator
npm run android           # Android emulator
npm run web               # Browser
npm run lint              # Expo lint
```

---

## Environment variables

```bash
# apps/backend/.env
DATABASE_URL=postgresql://user:password@localhost:5432/apex
PAYLOAD_SECRET=change_me_in_production

# apps/frontend/.env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

---

## Testing

| Type | Tool | Pattern |
|---|---|---|
| Integration | Vitest + React Testing Library | `*.int.spec.ts` |
| E2E | Playwright (Chromium) | `*.e2e.spec.ts` |

Playwright auto-starts the dev server before running e2e tests.
