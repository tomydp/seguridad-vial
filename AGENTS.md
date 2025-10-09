# Repository Guidelines

## Project Structure & Module Organization
Routes reside in the Next.js 15 App Router under `app/`, where `layout.tsx` wires providers and `page.tsx` renders the dashboard. Feature blocks sit in `components/` (domain widgets) and `components/ui/` (primitives). Shared logic lives in `lib/`, Prisma artifacts in `prisma/` with generated clients under `generated/prisma/`, static assets in `public/`, and Tailwind tokens in `app/globals.css`.

## Build, Test, and Development Commands
Run workflows with pnpm:
- `pnpm dev` serves `http://localhost:3000`; run `pnpm prisma:migrate` first to sync MySQL.
- `pnpm build` / `pnpm start` produce and host the production bundle.
- `pnpm lint` enforces `next/core-web-vitals`; fix every warning.
- `pnpm prisma:migrate`, `pnpm prisma:studio`, and `pnpm prisma:generate` manage schema evolution.
- `docker compose -f docker-compose.dev.yml up --build` launches the app plus MySQL for full-stack testing.

## Coding Style & Naming Conventions
TypeScript strict mode is enabled, so favor typed helpers in `lib/` and re-export contracts when useful. Stick to `PascalCase` components, `camelCase` functions and variables, and `UPPER_SNAKE_CASE` only for env constants. Prefer Tailwind utilities with the palette defined in `app/globals.css`; avoid ad-hoc CSS. Commit only after `pnpm lint` is clean.

## Testing Guidelines
Automated tests are not yet wired in; introduce the tooling you need (React Testing Library for units, Playwright for flows) and add a `pnpm test` script alongside new suites. Co-locate specs beside the feature, e.g., `components/foo/__tests__/foo.test.tsx`, and keep fixtures scoped. Before manual QA, apply migrations with `pnpm prisma:migrate` and seed through `prisma/seed.js` for consistent data.

## Commit & Pull Request Guidelines
Write concise, imperative commit subjects such as `Add driver ranking panel`, and split unrelated work into separate commits. PRs must link issues, summarize the impact, highlight Prisma migrations, and include UI evidence when visuals change. Wait for lint/build checks to pass and secure a reviewer before marking ready.

## Security & Configuration Tips
Copy `.env.example` to `.env`, fill in `DATABASE_URL` and `SHADOW_DATABASE_URL`, and keep secrets out of version control. The Docker Compose stack exposes MySQL on 3306—change the default credentials when sharing environments. After schema updates, run `pnpm prisma:generate` and scrub seeded personal data before pushing.
