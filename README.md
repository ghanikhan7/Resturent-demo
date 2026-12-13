# Saffron & Stone — Bilingual Restaurant Website

A luxury, bilingual (English & Arabic RTL) restaurant website built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**.

## Features

- **Bilingual EN / AR with True RTL Support**: Instant language switching persisted in `localStorage`, updating `<html lang>` and `<html dir>` across the entire application.
- **Editorial Typography**: `Cormorant Garamond` + `Plus Jakarta Sans` for English, paired with `Amiri` + `IBM Plex Sans Arabic` for Arabic (with automatic RTL letter-spacing reset).
- **Central Configuration**: All contact details, WhatsApp numbers, address, coordinates, and opening hours live in [`src/config/site.ts`](src/config/site.ts).
- **Interactive Menu Filtering**: Filter dishes across *All Courses*, *Mezze*, *From the Hearth*, *Mains*, *Desserts*, and *Botanical Elixirs*.
- **Configurable WhatsApp Reservations**: Direct WhatsApp CTAs plus a structured Quick Reservation Request form that opens a pre-filled localized WhatsApp message.
- **Editorial Photography & Lightbox**: Bespoke warm-lit food and architectural photography served via `next/image` with an accessible fullscreen lightbox.
- **Subtle Scroll Animations**: Lightweight `IntersectionObserver` reveals respecting `prefers-reduced-motion`.

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Customizing Contact & Restaurant Details

Edit [`src/config/site.ts`](src/config/site.ts) to update:

- `siteConfig.contact.whatsappNumber` (international digits without `+` or spaces)
- `siteConfig.contact.phoneDisplay`, `phoneHref`, `email`, `eventsEmail`, `instagramHandle`
- `siteConfig.location` (address, district, Google Maps URL)
- `siteConfig.hours` (localized service hours)

Edit [`src/data/menu.ts`](src/data/menu.ts) to update signature dishes and full menu items, and [`src/data/translations.ts`](src/data/translations.ts) for all English and Arabic copy.

## Deployment

### Deploy to Vercel (Recommended)

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects Next.js. Click **Deploy**.

### Self-Hosting (Node.js)

```bash
npm ci
npm run build
npm run start
```
