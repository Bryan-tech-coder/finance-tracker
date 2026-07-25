# Finance Tracker

![CI](https://github.com/Bryan-tech-coder/finance-tracker/actions/workflows/ci.yml/badge.svg)
![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-8884d8?logo=chartdotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

A personal finance dashboard: log income and expenses, import transactions from a bank CSV, see spending broken down by category and income vs. expenses over time, and track savings goals with progress bars.

**Live demo:** [finance-tracker-rust-sigma.vercel.app](https://finance-tracker-rust-sigma.vercel.app)

## Features

- Email/password authentication (NextAuth.js, credentials provider, hashed passwords)
- Transaction CRUD with type (income/expense) and category, validated with react-hook-form + zod
- CSV import with automatic category guessing from the transaction description
- Dashboard: spending-by-category donut chart, 6-month income vs. expense bar chart, summary stats (total income, expenses, net, savings rate)
- Savings goals with contribution tracking and progress bars
- Server Actions for all mutations, no hand-rolled REST API

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, Server Actions)
- TypeScript, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com/)
- PostgreSQL + [Prisma ORM](https://www.prisma.io/) (with the `@prisma/adapter-pg` driver adapter, required in Prisma 7)
- [NextAuth.js (Auth.js v5)](https://authjs.dev/)
- [Recharts](https://recharts.org/) for charts, with a colorblind-safe categorical palette

## Getting started

1. Start Postgres:

   ```bash
   docker compose up -d
   ```

2. Copy the environment file and fill in a secret:

   ```bash
   cp .env.example .env
   ```

   `DATABASE_URL` already points at the Docker Postgres instance (port 5434). Generate `AUTH_SECRET` with:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
   ```

3. Install dependencies and run migrations:

   ```bash
   npm install
   npx prisma migrate dev
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000), create an account, and start logging transactions.

## CSV import format

Expects a header row with `date`, `description`, and `amount` columns. Negative amounts are treated as expenses, positive as income; categories are guessed from keywords in the description (e.g. "Uber" → Transport, "Walmart" → Shopping) and can be edited afterward from the transaction list.

## Project structure

```
prisma/schema.prisma           User, Transaction, SavingsGoal models
src/auth.ts                    NextAuth config (credentials provider, JWT sessions)
src/proxy.ts                   Route protection (Next.js 16's proxy, formerly middleware)
src/lib/actions/                Server Actions (auth, transactions, goals)
src/lib/csv.ts                  CSV parsing + keyword-based category guessing
src/lib/chartColors.ts          Validated categorical palette for charts
src/components/transactions/    Table, form dialog, CSV import dialog
src/components/dashboard/       Charts and summary stat cards
src/components/goals/           Goal cards, create/contribute dialogs
src/app/(auth)/                 Login / register pages
src/app/(app)/                  Protected dashboard, transactions, goals pages
```

## Deployment

Deployed on [Vercel](https://vercel.com) with a [Neon](https://neon.tech) Postgres database. `package.json` includes a `postinstall: prisma generate` script so the generated client (gitignored) is rebuilt on every install — required since Vercel doesn't have it checked into the repo.

## Possible extensions

- Recurring transactions / budgets per category with over-budget alerts
- Multi-currency support
- OAuth providers (GitHub, Google)
- Automated test suite

## Author

**Bryan Ramos** — Software developer student at Holberton Coding School, Puerto Rico.
[GitHub](https://github.com/Bryan-tech-coder) · [Portfolio](https://portfolio-site-topaz-theta.vercel.app)
