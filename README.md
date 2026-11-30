# EL MASSRY STEEL — Corporate Website & Admin CMS

Official Next.js 15 + Turso (libSQL) + Drizzle ORM corporate website and Admin Content Management System for **El Massry Steel (المصري ستيل للإنشاءات المعدنية)** — Industrial Zone 8, El Sadat City, Egypt.

## Architecture (100% Free Hosting Ready)
- **Framework:** Next.js 15 (App Router) + React 19 + Tailwind CSS v4
- **Bilingual Support:** Full **Arabic (RTL) / English (LTR)** switcher in Navbar with official Arabic & English logos, Cairo Arabic typography, and optional Arabic content overrides in Admin Settings.
- **Database & Image Storage:** **Turso (libSQL)** Free Tier (5 GB storage)
  - Stores all site settings, products, projects, 29-project track record, clients, capabilities, RFQ inquiries, AND admin-uploaded WebP-compressed images (`/api/media/[id]` with immutable CDN caching).
  - Auto-initializes schema & seeds real company data automatically on first launch!
  - Works out-of-the-box locally using `file:./local.db` without needing cloud credentials during development.
- **Hosting:** **Vercel Free Tier** (Hobby Plan)

## Local Development
```bash
npm install
npm run dev
```
- Public Website: `http://localhost:3000`
- Admin Dashboard: `http://localhost:3000/admin`
- Default Admin Login (configurable via `.env.local` or Admin Settings):
  - **Email:** `admin@elmassrysteel.com`
  - **Password:** `ElMassry@2026`

## Free Deployment on Turso + Vercel (3 Minutes)
1. **Create Free Turso DB:**
   - Sign up at [turso.tech](https://turso.tech) -> Create Database (e.g., `elmassry-steel`).
   - Copy your **Database URL** (`libsql://...turso.io`) and generate a **Database Auth Token**.
2. **Push Repo to GitHub:**
   - Note: `.gitignore` automatically ignores the large raw client PDFs (`*.pdf`) and `local.db`. All optimized images are already in `public/assets/`.
3. **Deploy Free on Vercel:**
   - Import the repository on [vercel.com](https://vercel.com).
   - Add Environment Variables:
     - `TURSO_DATABASE_URL` = `libsql://...`
     - `TURSO_AUTH_TOKEN` = `...`
     - `ADMIN_EMAIL` = `admin@elmassrysteel.com`
     - `ADMIN_PASSWORD` = `<strong-password>`
     - `SESSION_SECRET` = `<random-32-char-secret>`
   - Click **Deploy**. On the very first request, the app automatically creates all tables in Turso and seeds all El Massry Steel products, projects, clients, and capabilities!
