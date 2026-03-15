# AJ Hoster Workspace

## Overview

pnpm workspace monorepo using TypeScript. AJ Hoster is a hosting company website with a React/Vite frontend and a lightweight Express API backend.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Backend**: Express 5 (minimal API for domain checks + health)
- **Database/CMS**: Firebase Realtime Database (content management)
- **Build**: Vite (frontend), esbuild (API server)

## Structure

```text
workspace/
├── artifacts/
│   ├── aj-hoster/         # React + Vite website (main frontend)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── chat/       # AI chatbot (DeepSeek)
│   │   │   │   ├── home/       # Homepage sections (DomainSearch, Hero, etc.)
│   │   │   │   ├── layout/     # Navbar, Footer, TopBar
│   │   │   │   └── ui/         # Core UI components (13 kept)
│   │   │   ├── contexts/       # CurrencyContext, ContentContext
│   │   │   ├── hooks/          # use-toast
│   │   │   ├── lib/            # firebase.ts, defaultContent.ts, utils.ts
│   │   │   └── pages/          # All website pages
│   │   └── vite.config.ts      # Includes domain check middleware
│   └── api-server/        # Express API (health + domain RDAP lookup)
└── scripts/               # Utility scripts
```

## Key Features

- **4 Hosting Pages**: Shared, VPS, WordPress, Reseller — unique premium designs with 6 animated sections each
- **Currency System**: PKR base currency, auto-converts via IP geolocation + Frankfurter exchange rates
- **Domain Checker**: Real-time RDAP lookups via Vite middleware (`/api/domains/check`)
- **Firebase CMS**: All content editable from `/admin` page
- **ChatBot**: DeepSeek-powered AI chat assistant

## UI Components (kept, all others removed)

`button`, `CurrencySelector`, `dialog`, `input`, `label`, `separator`, `sheet`, `skeleton`, `textarea`, `toast`, `toaster`, `toggle`, `tooltip`

## Color Scheme by Page

- **Shared Hosting**: Teal (`#00C2C8`)
- **VPS Hosting**: Blue/Purple
- **WordPress Hosting**: Purple/Pink
- **Reseller Hosting**: Amber/Red

## Domain Check Architecture

Browser calls `/api/domains/check?domain=example.com` → Vite dev server middleware catches it → fetches `https://rdap.org/domain/<domain>` server-side (no CORS) → returns `{ domain, available: boolean|null }`.

## Firebase Config

Project: `for-ajhoster` — config in `artifacts/aj-hoster/src/lib/firebase.ts`

## Workflows

- `artifacts/aj-hoster: web` — Vite dev server (frontend)
- `artifacts/api-server: API Server` — Express backend
