# Wrap It

A full-stack gifting storefront for thoughtful gifts, signature wrapping and handwritten notes. The landing page has been refreshed with a warm editorial design system, a custom “bow + W” logo and accessible interactions, while keeping the existing commerce flows intact.

## Highlights

- **Editorial landing page** — asymmetric hero with a layered gift collage, occasion bento grid, curated gift edit, customer stories, FAQ and a bold closing CTA.
- **Wrap Studio** — an interactive, keyboard-accessible wrapping picker that previews the three real wrapping options (Free, ₹20, ₹50) and the personal note.
- **Live storefront data with a demo fallback** — the gift edit loads real in-stock products from Prisma when the database is available. Without `DATABASE_URL`, the landing page stays fully browsable with a curated demo edit so it can be previewed anywhere.
- **Accessible interactions** — skip link, visible focus rings, semantic landmarks and headings, reduced-motion support, a pause control for the occasion ticker and a polished mobile navigation sheet.
- **Modern stack** — Next.js 16.5 (App Router, Turbopack), React 19.3, Tailwind CSS v4, TypeScript, Prisma + PostgreSQL, Better Auth and Stripe.

## Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) |
| UI | React 19.3, Tailwind CSS v4, Radix UI primitives, Lucide icons |
| Data | Prisma ORM + PostgreSQL |
| Auth | Better Auth (email/password + Google) |
| Payments | Stripe Checkout, cash on delivery |
| Images | ImageKit + local optimized imagery |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Preview without a database:** The landing page works out of the box. If `DATABASE_URL` is not configured, the “Gift edit” falls back to curated demo products and the header skips category loading. Connect a PostgreSQL database to use real products, accounts, cart, checkout and the seller dashboard.

## Environment variables

Create a `.env.local` file with the values needed for the features you use:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (Prisma) |
| `BETTER_AUTH_SECRET` | Better Auth session secret |
| `BASE_URL` | Auth client base URL (for example `http://localhost:3000`) |
| `NEXT_PUBLIC_APP_URL` | Public app URL used for uploads and Stripe redirects |
| `NEXT_PUBLIC_CURRENCY` | Currency symbol; defaults to `₹` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth (optional) |
| `STRIPE_SECRET_KEY` | Stripe checkout (loaded lazily; only required at checkout) |
| `NEXT_IMAGEKIT_PRIVATE_KEY` / `NEXT_IMAGEKIT_PUBLIC_KEY` | ImageKit uploads |

## Scripts

```bash
npm run dev      # start the Turbopack dev server
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint 10 + eslint-config-next 16 (flat config)
```

## Project structure

```text
app/
  (site)/                 storefront routes and root layout
  components/
    shared/               Navbar, NavAuth, SearchProduct
    ui/                   landing sections, ProductCard, Footer
  globals.css             design tokens, type, motion and layout primitives
  icon.svg                favicon mark
lib/
  actions/                server actions (products, cart, orders, navigation)
  format.ts               currency formatting helper
proxy.ts                  Next.js 16 route guard (renamed from middleware)
public/
  Logo.svg                custom logo mark
  images/                 optimized local landing imagery
prisma/                   schema + generated client
```

## A note on the demo content

When the database is unavailable, the landing page uses sample curated gifts, ratings and customer stories defined in the landing components. Swap those for real catalogue data and approved testimonials before launch.
