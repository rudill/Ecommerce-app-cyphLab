# SHOP.CO — Full-Stack E-Commerce Storefront

A modern, pure-CSS **Next.js (App Router + TypeScript)** e-commerce storefront designed to integrate cleanly with a **Spring Boot + PostgreSQL** backend.

---

## Implemented Pages & Features

### 1. Homepage (`/`)
- Dismissible promotion announcement bar
- Sticky/responsive navigation bar with **Shop** dropdown, live product search popover, cart preview, and mobile drawer
- Hero banner (`FIND CLOTHES THAT MATCHES YOUR STYLE`) with brand metrics and decorative accents
- Featured designer brand strip (`VERSACE`, `ZARA`, `GUCCI`, `PRADA`, `Calvin Klein`)
- **New Arrivals** and **Top Selling** 4-column product grids with star ratings and discount badges
- **Browse by Dress Style** asymmetric Bento grid (`Casual`, `Formal`, `Party`, `Gym`)
- **Our Happy Customers** interactive review carousel
- Overlapping newsletter subscription banner and 5-column footer with payment badges

### 2. Product Detail Page (`/product` and `/product/[slug]`)
- Breadcrumb navigation (`Home > Shop > Men > T-shirts`)
- Interactive thumbnail gallery + main product viewer
- Color swatch selector, size pill selector, quantity stepper, and **Add to Cart** wired to global cart state
- Tabbed section (`Product Details`, `Rating & Reviews`, `FAQs`) with rating filter chips, sort dropdown (`Latest`, `Highest Rated`, `Lowest Rated`, `Oldest`), **Write a Review** form, and **Load More Reviews** pagination
- **You Might Also Like** 4-column related products grid

---

## Repository Structure

```text
.
├── .github/workflows/frontend-ci.yml   # CI workflow (typecheck + production build)
├── .gitignore                          # Node.js, Next.js, env, and Spring Boot ignores
├── .gitattributes                      # Normalized LF line endings and binary asset rules
├── README.md
└── frontend/                           # Next.js App Router + TypeScript storefront
    ├── .env.example                    # Template environment configuration
    ├── BACKEND_INTEGRATION.md          # Spring Boot REST API & PostgreSQL schema contract
    ├── next.config.ts                  # API proxy rewrites (/api/v1/* -> Spring Boot)
    ├── public/images/                  # Product, hero, and category studio imagery
    └── src/
        ├── app/                        # App Router pages & global light-theme CSS
        ├── components/                 # Homepage & Product Detail UI components
        ├── context/                    # Client CartContext provider
        ├── data/                       # Typed seed/mock catalog & review data
        ├── lib/                        # Spring Boot API client with graceful mock fallback
        ├── styles/                     # Pure CSS modules (homepage.css, product-detail.css)
        └── types/                      # Shared TypeScript DTO interfaces
```

---

## Getting Started (Frontend)

### Prerequisites
- **Node.js** 20+ (tested on Node 24)
- **npm** 10+

### Local Setup

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts (`frontend/`)

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start local development server |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run build` | Create optimized production build |
| `npm run start` | Serve production build locally |

---

## Environment Variables (`frontend/.env.local`)

| Variable | Default | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8080/api/v1` | Spring Boot API base URL |
| `NEXT_PUBLIC_USE_MOCK_DATA` | `true` | Set to `false` to fetch live data from Spring Boot |
| `BACKEND_INTERNAL_URL` | `http://localhost:8080` | Server-side target for Next.js `/api/v1/*` rewrites |

---

## Connecting the Spring Boot + PostgreSQL Backend

The frontend API service in `frontend/src/lib/api.ts` is pre-wired to call your Spring Boot endpoints when `NEXT_PUBLIC_USE_MOCK_DATA=false` and automatically falls back to typed mock data while the backend is offline.

See [`frontend/BACKEND_INTEGRATION.md`](frontend/BACKEND_INTEGRATION.md) for:
- Exact REST endpoint paths & JSON DTO contracts
- Suggested PostgreSQL DDL (`products`, `product_variants`, `product_images`, `reviews`, `newsletter_subscribers`)
- Spring Boot CORS configuration notes
