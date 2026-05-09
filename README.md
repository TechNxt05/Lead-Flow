# LeadFlow

LeadFlow is a production-grade, single-screen CRM MVP for managing sales leads, discussion timelines, and follow-up reminders.

## Overview

This implementation focuses on:
- clean full-stack architecture
- product-quality UX on one screen
- scalable feature-based organization
- production-ready workflows (validation, seed data, Docker, deployment readiness)

## Features

- Lead cards with name, company, status badge, latest note, relative time, and follow-up badge
- Status filters across all required stages
- Debounced, case-insensitive lead search
- Today's follow-ups pinned at the top
- Overdue follow-ups highlighted in red
- Timeline dialog with reverse-chronological discussions
- Add discussion with optional follow-up date/time
- Status update directly from timeline dialog
- Optimistic updates via TanStack Query
- Loading skeletons, empty states, and toast notifications

## Architecture

```txt
app/
  api/
  globals.css
  layout.tsx
  page.tsx

components/
  providers/
  ui/

features/
  leads/
    api/
    components/
    hooks/
    lib/
    types/

lib/
  api-response.ts
  prisma.ts
  utils.ts
  validations/

prisma/
  schema.prisma
  seed.ts
```

## Tech Stack

- Next.js App Router + TypeScript
- React 19
- TailwindCSS + shadcn/ui
- TanStack Query
- Prisma ORM + PostgreSQL
- Zod
- date-fns + lucide-react
- Docker + Docker Compose

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Setup environment:
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client and run migrations:
   ```bash
   npm run db:generate
   npx prisma migrate dev --name init
   ```
4. Seed sample data:
   ```bash
   npm run db:seed
   ```
5. Start development server:
   ```bash
   npm run dev
   ```

App URL: [http://localhost:3000](http://localhost:3000)

## Docker Setup

```bash
docker compose up --build
```

Services:
- `app`: Next.js app at `http://localhost:3000`
- `postgres`: PostgreSQL at `localhost:5432`

## Environment Variables

Use `.env.example`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/leadflow?schema=public"
```

## Prisma Commands

- Generate client: `npm run db:generate`
- Migrate database: `npm run db:migrate`
- Seed records: `npm run db:seed`

## API Overview

- `GET /api/leads`
- `POST /api/leads`
- `PATCH /api/leads/[id]`
- `POST /api/leads/[id]/discussions`

All routes provide typed JSON envelopes and proper status codes.

## Screenshots

![Landing page](./public/screenshots/image-ecf3dcdd-d464-4fba-8023-6b7205032055.png)
![Lead timeline dialog](./public/screenshots/image-10eb9966-666a-44a7-8d34-5a496c56b73b.png)
![Add lead dialog](./public/screenshots/image-42b89ef0-de9e-4618-8408-6a42de41a90f.png)

## Deployment

Vercel + Neon ready:
1. Create Neon PostgreSQL database
2. Set `DATABASE_URL` in Vercel project settings
3. Run Prisma migrations in deployment pipeline
4. Deploy the app

## Future Improvements

- keyboard shortcuts for power users
- server-side pagination for larger lead sets
- activity ownership metadata on discussions
- role-based permissions if auth is introduced later
