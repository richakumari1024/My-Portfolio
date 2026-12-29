# RK. — Richa Kumari Portfolio

Personal portfolio for **Richa Kumari**, a B.Tech student and aspiring Data Scientist & AI/ML Engineer. Built with **Next.js 15**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All portfolio copy, education details, skills, projects, achievements, social links, and placeholders live in one file:

- `src/data/portfolio.ts`

To update the downloadable resume PDF, replace:

- `public/Richa_Kumari_Resume.pdf`

## Deploying to Vercel

1. Push this repository to GitHub (`.gitignore` is already configured).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default **Next.js** framework settings (no environment variables required).
4. Click **Deploy**.

`metadataBase`, `robots.txt`, and `sitemap.xml` automatically resolve from `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL`.

## Production Build Check

```bash
npm run build
npm run start
```
