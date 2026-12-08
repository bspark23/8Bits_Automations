# 8Bits_Automations

Official website for **8Bits Automations** — smart home automation, CCTV and surveillance, smart access control, solar & inverter systems, and networking & Starlink for homes, estates, and businesses across Nigeria.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- framer-motion
- Redux Toolkit + SWR

## Content & API

All public content (pages, services, insights, legal pages, settings) and submissions are served by the multi-tenant website API:

`https://us-central1-ayha-the-market.cloudfunctions.net/api/v1/websites/8bitsautomations.com`

- `GET /content` — site content and system settings
- `GET /post` — blog posts
- `POST /subscriber` — newsletter sign-ups and contact enquiries (visible in Admin → Subscribers)
- `POST /auth/*` — admin authentication

The app falls back to seeded content in `src/constants/` when the API is unavailable, so the site renders fully without a live tenant.

Override the API base URL with `NEXT_PUBLIC_API_BASE_URL`.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Admin

The admin area lives under `/admin` (dashboard, blog, pages, subscribers, staff, settings) and is powered by the same API.
