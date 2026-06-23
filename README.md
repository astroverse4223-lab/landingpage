# DevCodeX.Hub

A premium 3D developer hub built with **Next.js 14 (App Router)**, **TypeScript**,
**Tailwind CSS**, **Three.js**, **Framer Motion**, and **Resend** for the
contact form.

## Quick start

```powershell
cd C:\Users\count\Desktop\landingpage
npm install
npm run dev        # http://localhost:3000  (or pass -p 3737 if 3000 is busy)
npm run build && npm start   # production build + serve
```

## Contact form — real email delivery (Resend)

The contact form on `/api/contact` is wired to **Resend's HTTP API**
(no SMTP anywhere — pure fetch from a Next.js route handler).

### One-time setup

1. Sign up at [resend.com](https://resend.com) and grab an API key
   from **API Keys → Create API key**.
2. Copy `.env.example` → `.env.local`:
   ```powershell
   Copy-Item .env.example .env.local
   ```
3. Open `.env.local` and paste your key:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxx
   CONTACT_TO_EMAIL=devxodex01@gmail.com
   CONTACT_FROM_EMAIL=DevCodeX.Hub <onboarding@resend.dev>
   ```
4. Restart `npm run dev`.

That's it — submissions from the form will now land in your inbox.

### Going to production

`onboarding@resend.dev` only sends to **your own Resend-verified email** —
fine for testing, but real visitors can't receive from it. Before going live:

1. In Resend → **Domains → Add Domain**, add a domain you control
   (e.g. `devcodex.dev` or whatever you own).
2. Add the DNS records Resend gives you (SPF + DKIM).
3. Once verified, update `.env.local`:
   ```
   CONTACT_FROM_EMAIL=DevCodeX.Hub <hello@yourdomain.com>
   ```
4. Redeploy. Now the form works for everyone.

### Deploy

Easiest: **Vercel**.

```powershell
npm i -g vercel
vercel
# add RESEND_API_KEY in the Vercel dashboard → Project Settings → Environment Variables
```

## File map

```
app/
  layout.tsx                 — fonts, metadata, theme color
  page.tsx                   — composes the full page
  globals.css                — Tailwind + glassmorphism + utility classes
  api/contact/route.ts       — Resend-backed contact form endpoint
components/
  Navbar.tsx                 — sticky glass nav + mobile sheet
  Hero.tsx                   — animated title + magnetic CTAs
  Scene3D.tsx                — Three.js wireframe sphere + rings + particles
  Stats.tsx                  — animated counters
  Projects.tsx               — filter chips + cinematic modal
  Skills.tsx                 — holographic skill cards by category
  Timeline.tsx               — scroll-progress career timeline
  EcosystemMap.tsx           — 5-layer project ecosystem
  Testimonials.tsx           — rotating 3D-tilt testimonial cards
  Contact.tsx                — socials + glass form
  Footer.tsx                 — minimal footer
  ui/GlowButton.tsx          — reusable magnetic/shimmer button
lib/
  data.ts                    — all content (projects, skills, timeline, stats)
  utils.ts                   — cn() + format helpers
```

## Tech notes

- **SSR safety** — `Scene3D` is dynamically imported with `ssr: false`
  so Three.js never breaks the server build.
- **Performance** — DPR clamped to 2 desktop / 1.5 mobile; particle count
  halved on mobile. Respects `prefers-reduced-motion`.
- **Rate limiting** — `/api/contact` has a small in-memory rate limit
  (5 / 10min / IP). For multi-instance prod, swap in Upstash Redis.
- **Honeypot** — there is a hidden `company` field; bots that fill it
  are silently dropped.
- **HTML email** — the message you receive renders nicely in Gmail,
  Outlook, and Apple Mail with a gradient header matching the page.

## Social links (already wired)

| Network | Handle |
| --- | --- |
| Email | devxodex01@gmail.com |
| GitHub | [@astroverse4223-lab](https://github.com/astroverse4223-lab) |
| LinkedIn | [LinkedIn](https://www.linkedin.com/in/david-hawley-5936a817a/) |

Update `components/Contact.tsx` and `components/Footer.tsx` to change them.
