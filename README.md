# Apex

A full-stack monorepo with a Payload CMS backend and a React Native + Web frontend.

## Stack

| Layer | Technology |
|---|---|
| Backend | Next.js 16, Payload CMS 3, PostgreSQL |
| Frontend | Expo 55, React Native 0.82, Expo Router |
| Styling | NativeWind v4 (Tailwind CSS for RN), tailwind-variants |
| UI | Gluestack UI v3, react-aria / react-stately, @react-navigation/drawer |
| State | Zustand (persisted via expo-secure-store) |
| Data fetching | TanStack Query v5 |
| Shared API | `ky` REST client, `expo-secure-store` JWT storage |
| Testing | Vitest (integration), Playwright (e2e) |

## Monorepo Layout

```
apps/
  backend/     Next.js + Payload CMS API server
  frontend/    Expo app (iOS, Android, Web)
packages/
  api/         Shared REST client and auth helpers
  types/       Payload-generated TypeScript types
```

## Prerequisites

- Node.js `^18.20.2` or `>=20.9.0`
- PostgreSQL running locally (or via Docker)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example apps/backend/.env
# Edit apps/backend/.env — set DATABASE_URL and PAYLOAD_SECRET

# 3. Start the backend
npm run dev:backend       # http://localhost:3000
                          # http://localhost:3000/admin  (Payload admin)

# 4. Start the frontend (in a separate terminal)
npm run dev:frontend      # Expo dev server
```

On first run, navigate to `http://localhost:3000/admin` to create the initial admin user.

## Commands

### Monorepo root

```bash
npm run dev:backend       # Backend dev server
npm run dev:frontend      # Expo dev server
npm run generate:types    # Regenerate shared TypeScript types from Payload collections
npm run test              # Run all backend tests
```

### Backend (`apps/backend`)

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

### Frontend (`apps/frontend`)

```bash
npm run dev               # Expo dev server
npm run ios               # iOS simulator
npm run android           # Android emulator
npm run web               # Browser
npm run lint              # Expo lint
```

## Environment Variables

```bash
# Backend (apps/backend/.env)
DATABASE_URL=postgresql://user:password@localhost:5432/apex
PAYLOAD_SECRET=change_me_in_production

# Frontend (apps/frontend/.env)
EXPO_PUBLIC_API_URL=http://localhost:3000/api
```

## Backend Architecture

- **Payload CMS** runs as a Next.js plugin; config in `apps/backend/src/payload.config.ts`
- **Collections**: `Users` (auth), `Posts` (blog), `Media` (uploads with resizing)
- **Admin panel**: `/admin`
- **REST API**: `/api/<collection>`
- **GraphQL**: `/api/graphql`
- After changing any collection, run `npm run generate:types` from the root

## Frontend Architecture

- File-based routing via Expo Router under `apps/frontend/app/`
  - `(auth)/login.tsx` — unauthenticated login screen
  - `(app)/index.tsx` — authenticated home screen
  - `(app)/posts/` — posts list, detail, and create screens
  - `(app)/users/` — users list, detail, and create screens
- **State management**: Zustand stores in `stores/` persisted via `expo-secure-store`
- **Data fetching**: TanStack Query for server state synchronization
- Auth state is managed in `packages/api`; JWT persisted via `expo-secure-store`
