# CREWS — Premium Menswear

> **Get Identified.** Premium menswear crafted for the modern gentleman, born in Villupuram, Tamil Nadu.

---

## About

CREWS is a premium menswear house offering shirts, polo T-shirts, trousers, jeans, and accessories. This repository contains the official marketing website — a single-page showcase built for performance, visual elegance, and direct WhatsApp ordering.

### Key Features

- 🖤 Editorial, luxury-grade design system (black × ivory × gold)
- ✨ Smooth scroll-reveal animations powered by Framer Motion
- 📱 Fully responsive — mobile-first
- 💬 Integrated WhatsApp ordering flow
- 🗺️ Google Maps store embed
- 🔍 SEO-ready with structured data (Schema.org `ClothingStore`)
- ⚡ TanStack Start (React 19 + SSR) for fast server-rendered pages

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [TanStack Start](https://tanstack.com/start) (React 19 + SSR) |
| Routing | [TanStack Router](https://tanstack.com/router) (file-based) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) + tw-animate-css |
| Animations | [Framer Motion](https://www.framer.com/motion/) |
| UI Primitives | [Radix UI](https://www.radix-ui.com/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Build Tool | [Vite 7](https://vite.dev) |
| Package Manager | [Bun](https://bun.sh) |

---

## Getting Started

### Prerequisites

- **Bun** ≥ 1.1 — [Install Bun](https://bun.sh/docs/installation)
- Node.js ≥ 18 (used by Vite internals)

### Installation

```bash
# Install dependencies
bun install

# Start the development server
bun run dev
```

The app will be available at **http://localhost:3000**.

### Build for Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

---

## Project Structure

```
src/
├── assets/          # Product images and lookbook photos
├── components/
│   ├── crews/       # Brand-specific page sections and components
│   └── ui/          # Reusable Radix UI primitives (shadcn/ui style)
├── hooks/           # Custom React hooks
├── lib/             # Server config, utilities, error reporting
├── routes/          # TanStack file-based routes
│   ├── __root.tsx   # App shell (HTML head, QueryClient, error boundary)
│   └── index.tsx    # Home page (/)
├── styles.css       # Global design tokens + Tailwind theme
├── server.ts        # SSR server entry with error normalisation
└── start.ts         # TanStack Start instance + middleware
public/
├── favicon.svg      # Brand favicon
└── robots.txt       # Crawler directives
```

---

## Contact & Store

| | |
|---|---|
| **Phone / WhatsApp** | +91 99903 43478 |
| **Email** | info@crewsclothing.in |
| **Address** | No.432 Royal Guest House Building, Near Collector Office, Villupuram, Tamil Nadu – 605602 |
| **Hours** | Mon – Sun · 10:00 AM – 9:30 PM |

---

© 2025 CREWS · All rights reserved.
