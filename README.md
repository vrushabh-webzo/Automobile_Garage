# Apex Torque Motors — Precision Automobile Garage Website

A production-quality, fully responsive, frontend-only multi-brand automobile garage web application built with **React 19**, **Vite**, **Tailwind CSS v4**, **Redux Toolkit**, **React Router v7**, **Motion**, **Lenis**, and **React Hook Form + Zod**.

## Quick Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint & format:

```bash
npm run lint
npm run format
```

## Folder Structure

```text
src/
  app/          # Redux store & listenerMiddleware (localStorage persistence for theme, auth, booking draft)
  components/
    ui/         # Reusable design system primitives (Button, Card, Badge, Chip, Modal, Tabs, Stepper, GaugeMeter, etc.)
    layout/     # Header, Footer, FloatingActions (WhatsApp, Back-to-Top, 24x7 SOS), InitialLoader, CookieBanner
    home/       # Home page sections (Hero, BrandMarquee, InstantEstimate, BeforeAfterSlider, ReviewsSlider, etc.)
  data/         # Realistic Indian automotive JSON data (brands, services, packages, reviews, faqs, blog, team, offers)
  features/     # Redux Toolkit slices & thunks (ui, auth, services, packages, booking, jobs, reviews, offers, cars)
  hooks/        # useDebounce, useMediaQuery, useReducedMotion, useTranslation
  i18n/         # English (en), Hindi (hi), and Gujarati (gu) UI strings
  pages/        # Route pages (Home, Services, ServiceDetail, Packages, Book, Track, Dashboard, Gallery, About, Blog, Contact, Offers, Auth, 404)
  routes/       # React Router v7 createBrowserRouter with React.lazy + Suspense & ProtectedRoute
  services/     # Mock API helper (fetchJson + simulated async delays)
  utils/        # GARAGE_CONFIG constants, formatINR currency helper, Zod schemas
  index.css     # Tailwind v4 @import + @theme design tokens + light/dark CSS variables
```

## How to Customize

1. **Garage Name, Phone, Address, Hours & Map**: Edit `GARAGE_CONFIG` in `src/utils/constants.js` and the JSON-LD schema in `index.html`.
2. **Colors & Typography**: Update the `@theme` block and `:root` / `.dark` CSS variables in `src/index.css`.
3. **Images**: Replace the WebP image URLs in `src/data/services.json`, `src/data/team.json`, `src/data/blog.json`, `src/components/home/HeroSection.jsx`, and `src/components/home/BeforeAfterSlider.jsx`.
4. **Prices & Packages**: Update `priceMin`/`priceMax` in `src/data/services.json`, `prices` (`Hatchback`, `Sedan`, `SUV`) in `src/data/packages.json`, and brand multipliers in `src/data/brands.json`.
