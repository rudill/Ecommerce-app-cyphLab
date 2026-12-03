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

### 3. Category Page (`/category` and `/category/[slug]`)
- Collapsible sidebar filters (subcategories, dual-handle price slider, color swatches, size pills, dress style)
- Sorting (`Most Popular`, `Price: Low to High`, `Price: High to Low`, `Highest Rated`) and pagination

### 4. Cart Page (`/cart`)
- Persistent cart item list with quantity steppers, item removal, and `Order Summary`
- Promo code validation (`SAVE20`, `SAVE30`, `WELCOME10`) and checkout order creation

---

## Repository Structure

```text
.
├── .github/workflows/
│   ├── frontend-ci.yml                 # Frontend CI (typecheck + production build)
│   └── backend-ci.yml                  # Backend CI (Java 17 + Maven tests)
├── .env.example                        # Root Docker Compose environment defaults
├── .gitignore                          # Node.js, Next.js, env, and Spring Boot ignores
├── .gitattributes                      # Normalized LF line endings and binary asset rules
├── docker-compose.yml                  # Full-stack Compose setup (PostgreSQL + Backend + Frontend)
├── README.md
├── backend/                            # Spring Boot 4.2.0 + PostgreSQL REST API
│   ├── .dockerignore
│   ├── Dockerfile                      # Multi-stage Maven + JRE 17 container build
│   ├── pom.xml
│   └── src/
│       ├── main/java/com/shopco/backend/
│       └── test/java/com/shopco/backend/
└── frontend/                           # Next.js App Router + TypeScript storefront
    ├── .dockerignore
    ├── .env.example                    # Template environment configuration
    ├── Dockerfile                      # Multi-stage Next.js standalone container build
    ├── BACKEND_INTEGRATION.md          # Spring Boot REST API & PostgreSQL schema contract
    ├── next.config.ts                  # Standalone output & API proxy rewrites (/api/v1/* -> Spring Boot)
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

## Running with Docker Compose (Full Stack: PostgreSQL + Spring Boot + Next.js)

### Prerequisites
- **Docker Desktop** (or Docker Engine + Docker Compose v2)

### Start All Services
From the repository root:

```powershell
# Optional: customize database credentials or ports before starting
Copy-Item .env.example .env

# Build and start PostgreSQL 16, Spring Boot backend, and Next.js frontend
docker compose up --build
```

Run in detached mode with:

```powershell
docker compose up -d --build
```

### Service URLs & Ports
- **Frontend Storefront**: [http://localhost:3000](http://localhost:3000)
- **Backend REST API**: [http://localhost:8081/api/v1](http://localhost:8081/api/v1)
- **Swagger UI**: [http://localhost:8081/swagger-ui/index.html](http://localhost:8081/swagger-ui/index.html)
- **PostgreSQL 16 (`shopco`)**: `localhost:5432` (persisted in the `postgres_data` Docker volume)

### Stop & Reset
```powershell
# Stop containers while preserving the PostgreSQL database volume
docker compose down

# Stop containers and remove the PostgreSQL data volume (clean reset)
docker compose down -v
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
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8081/api/v1` | Spring Boot API base URL |
| `NEXT_PUBLIC_USE_MOCK_DATA` | `true` | Set to `false` to fetch live data from Spring Boot |
| `BACKEND_INTERNAL_URL` | `http://localhost:8081` | Server-side target for Next.js `/api/v1/*` rewrites |

---

## Getting Started (Backend — Spring Boot + PostgreSQL)

### Prerequisites
- **Java 17+** (tested with OpenJDK 17)
- **Maven 3.9+** (or included `./mvnw`)
- **PostgreSQL 14+** (or use the included `h2` profile for quick local testing without PostgreSQL)

### Option A: Run Immediately with In-Memory H2 (PostgreSQL Mode — Recommended Without Local PostgreSQL)
```powershell
cd backend
mvn spring-boot:run "-Dspring-boot.run.profiles=h2"
```

### Option B: Run with PostgreSQL (Default)
1. Ensure PostgreSQL is running locally on port `5432` and create a database named `shopco`.
2. Set environment variables (Windows PowerShell) or copy `backend/src/main/resources/application-local.yaml.example` to `backend/src/main/resources/application-local.yaml`:
   ```powershell
   cd backend
   $env:DB_HOST="localhost"; $env:DB_PORT="5432"; $env:DB_NAME="shopco"; $env:DB_USERNAME="postgres"; $env:DB_PASSWORD="postgres"; mvn spring-boot:run
   ```
3. In `frontend/.env.local`, set `NEXT_PUBLIC_USE_MOCK_DATA=false` and restart the frontend.

### Run Backend Tests
```powershell
cd backend
mvn test
```

### Swagger UI / OpenAPI 3 Docs
When the backend is running (default port `8081`, configurable via `SERVER_PORT`):
- **Swagger UI**: `http://localhost:8081/swagger-ui/index.html`
- **OpenAPI JSON**: `http://localhost:8081/v3/api-docs`

---

## Connecting the Spring Boot + PostgreSQL Backend

The frontend API service in `frontend/src/lib/api.ts` is pre-wired to call your Spring Boot endpoints when `NEXT_PUBLIC_USE_MOCK_DATA=false` and automatically falls back to typed mock data while the backend is offline.

See [`frontend/BACKEND_INTEGRATION.md`](frontend/BACKEND_INTEGRATION.md) for:
- Exact REST endpoint paths & JSON DTO contracts
- Suggested PostgreSQL DDL (`products`, `product_variants`, `product_images`, `reviews`, `newsletter_subscribers`)
- Spring Boot CORS configuration notes
