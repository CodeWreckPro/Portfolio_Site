# Editorial Portfolio (Next.js, App Router)

## Tech Stack
- Next.js (App Router), TypeScript, CSS Modules
- Framer Motion (light animations), `next/image`
- Vercel serverless function for email (Resend)

## Setup
- Ensure Node `>=18.17.0`
- Install dependencies: `npm install`
- Start dev server: `npm run dev`

## Content
- Edit resume source files at repo root: `summary.txt`, `skills.txt`, `experience.txt`, `projects.txt`, `education.txt`
- Section configs for easy editing: `public/data/sections/*.json`
- Base normalized JSON (optional): `public/data/base/*.json`

## Email
- Create a Resend API key and set it in Vercel project as `RESEND_API_KEY`
- API route: `app/api/contact/route.ts` (POST)

## Deploy (Vercel)
- Push repository to GitHub (private or public)
- Import project at Vercel and select this repo
- Add environment variable `RESEND_API_KEY`
- Trigger deployment; Vercel builds and serves

## Notes
- Honors `prefers-reduced-motion`
- Avoids heavy assets; uses light SVG/gradients
- Dark/light theme tokens aligned to provided palette
