# CampusIQ — College Discovery Platform

A full-stack college discovery platform built with Next.js 15, Prisma, and PostgreSQL. Inspired by Careers360 and CollegeDunia.

## Features
- College listing with search, filters, and sorting
- College detail page (overview, fees, placements, courses, reviews)
- Side-by-side college comparison (up to 3)
- Save/shortlist colleges
- JWT authentication (signup/login)
- Responsive UI — works on mobile and desktop
- Falls back to demo data if database is unavailable

## Tech Stack
- **Frontend**: Next.js 15 App Router, React, TypeScript, TailwindCSS v4
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL (Neon)
- **Auth**: JWT (jsonwebtoken + bcryptjs)
- **Validation**: Zod v3

## Local Setup

### 1. Clone and install
```bash
git clone https://github.com/yourname/campusiq
cd campusiq
npm install
```

### 2. Configure environment
```bash
cp .env.example .env.local
# Edit .env.local with your Neon database URL and JWT secret
```

### 3. Run database migrations and seed
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

### 4. Start dev server
```bash
npm run dev
```

Visit http://localhost:3000

## Deploy to Vercel + Neon

### 1. Create Neon database
1. Go to https://neon.tech and create a free project
2. Copy the connection string

### 2. Deploy to Vercel
1. Push code to GitHub
2. Import repo at https://vercel.com/new
3. Add environment variables:
   - `DATABASE_URL` — your Neon connection string
   - `JWT_SECRET` — random 32+ char string

### 3. Run migrations on Vercel
```bash
npx vercel env pull .env.local
npx prisma db push
npx tsx prisma/seed.ts
```

## Environment Variables
| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string (Neon) |
| `JWT_SECRET` | Secret for JWT signing (min 32 chars) |
| `NEXT_PUBLIC_APP_URL` | Your app URL (optional) |

## Project Structure
```
src/
├── app/               # Next.js App Router pages + API routes
│   ├── api/           # Backend API routes
│   ├── colleges/      # College listing + detail pages
│   ├── compare/       # Compare page
│   ├── saved/         # Saved colleges page
│   ├── login/         # Login page
│   └── signup/        # Signup page
├── components/        # Reusable React components
│   ├── college/       # College-specific components
│   ├── compare/       # Compare bar component
│   ├── layout/        # Navbar
│   └── ui/            # Base UI components
├── data/              # Static mock/seed data
├── hooks/             # React hooks (useAuth, useCompare)
├── lib/               # Utilities, db client, JWT helpers
├── services/          # API client
├── types/             # TypeScript types
└── validators/        # Zod schemas
prisma/
├── schema.prisma      # Database schema
└── seed.ts            # Seed script
```
