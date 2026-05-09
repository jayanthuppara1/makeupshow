# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

- **portfolio** (`artifacts/portfolio/`) — Indian makeup artist portfolio website (React + Vite, at `/`)
  - Single-page scrolling portfolio for "Priya Mehta" (placeholder name, to be updated)
  - Sections: Hero, About, Gallery, Services, Testimonials, Contact/Enquiry, Footer
  - Pastel color palette (blush, rose, champagne, dusty mauve)
  - 16 AI-generated gallery images in `artifacts/portfolio/public/images/`
  - Framer Motion scroll-triggered animations on gallery cards
  - Filterable gallery by category (Bridal, Sangeet, Mehendi, Engagement, Editorial)
  - Contact form uses mailto action

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
