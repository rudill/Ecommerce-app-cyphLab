# SHOP.CO — Full-Stack E-Commerce Storefront

A full-stack **Next.js 15 (App Router + TypeScript)** and **Spring Boot 4.2.0 (Java 17) + PostgreSQL 16** e-commerce storefront translated from the SHOP.CO Figma design, featuring pure-CSS responsive pages, persistent cart & checkout, product filtering, review submission, OpenAPI/Swagger UI docs, and full Docker Compose containerization.

---

## Storefront Preview

![SHOP.CO Homepage](docs/screenshots/homepage.png)

---

## Technologies Used

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router, Standalone SSR), React 19, TypeScript 5, Pure CSS (custom design tokens, no UI framework) |
| **Backend** | Spring Boot 4.2.0, Java 17, Spring WebMVC, Spring Data JPA (Hibernate), Jakarta Bean Validation |
| **Database** | PostgreSQL 16 (Docker & production), H2 Database in PostgreSQL compatibility mode (`h2` & `test` profiles) |
| **API Documentation** | Springdoc OpenAPI 3 (`springdoc-openapi-starter-webmvc-ui` 3.2.1), Swagger UI |
| **Testing** | JUnit 5, Spring Boot Test (`@SpringBootTest` + MockMvc), TypeScript Compiler (`tsc --noEmit`) |
| **DevOps & CI** | Docker multi-stage builds, Docker Compose, GitHub Actions CI (`frontend-ci.yml`, `backend-ci.yml`) |

---

## System Architecture

```mermaid
flowchart LR
    U["Customer Browser"] -->|HTTP :3000| FE["Next.js 15 Storefront (frontend:3000)"]
    U -->|Client API + Swagger :8081| BE["Spring Boot 4.2.0 REST API (backend:8081)"]
    FE -->|SSR Internal Network http://backend:8081| BE
    subgraph BE_LAYERS["Spring Boot Backend Layers"]
        CTRL["REST Controllers (/api/v1/* + Swagger UI)"] --> SVC["Services & Pricing Logic"]
        SVC --> REPO["Spring Data JPA Repositories"]
    end
    REPO -->|JDBC :5432| DB[("PostgreSQL 16 (db:5432)")]
    DB --- VOL[("postgres_data Volume")]
```

- **Server-Side Rendering vs. Browser Routing**: Inside Docker, Next.js Server Components call `BACKEND_INTERNAL_URL` (`http://backend:8081/api/v1`) directly over the private `shopco-network` bridge, while browser interactions call `NEXT_PUBLIC_API_BASE_URL` (`http://localhost:8081/api/v1`).
- **Automatic Seeding**: On initial startup (`DataSeeder`), if `products` or `promo_codes` are empty, the backend seeds the full product catalog, gallery images, color swatches, sizes, FAQs, customer reviews, and promo codes (`SAVE20`, `SAVE30`, `WELCOME10`).

---

## Database Design

The Spring Boot JPA layer persists data across **11 PostgreSQL tables**:

```mermaid
erDiagram
    products ||--o{ product_images : has
    products ||--o{ product_colors : offers
    products ||--o{ product_faqs : documents
    products ||--o{ product_sizes : stocks
    products ||--o{ product_details : lists
    products ||--o{ reviews : receives
    shop_orders ||--|{ order_items : contains
    products ||--o{ order_items : referenced_by

    products {
        bigint id PK
        varchar slug UK
        varchar title
        text description
        int price
        int original_price
        int discount_percentage
        double rating
        varchar image_url
        varchar category
        varchar dress_style
        varchar sub_category
        varchar default_size
        int total_reviews_count
        int catalog_order
        timestamptz created_at
    }
    product_images {
        bigint id PK
        bigint product_id FK
        varchar image_key
        varchar thumb_url
        varchar full_url
        varchar alt
        int sort_order
    }
    product_colors {
        bigint id PK
        bigint product_id FK
        varchar color_name
        varchar color_hex
        int sort_order
    }
    product_faqs {
        bigint id PK
        bigint product_id FK
        varchar question
        text answer
        int sort_order
    }
    product_sizes {
        bigint product_id FK
        varchar size_label
    }
    product_details {
        bigint product_id FK
        varchar detail_text
    }
    reviews {
        bigint id PK
        bigint product_id FK
        varchar customer_name
        double rating
        boolean verified
        text comment
        boolean featured
        varchar posted_at
        date iso_date
    }
    promo_codes {
        bigint id PK
        varchar code UK
        double discount_rate
        boolean active
    }
    shop_orders {
        bigint id PK
        varchar order_number UK
        varchar promo_code
        int subtotal
        int discount_amount
        int delivery_fee
        int total
        timestamptz created_at
    }
    order_items {
        bigint id PK
        bigint order_id FK
        bigint product_id
        varchar product_title
        varchar color_name
        varchar size_label
        int unit_price
        int quantity
    }
    newsletter_subscribers {
        bigint id PK
        varchar email UK
        timestamptz subscribed_at
    }
```

| Table | Purpose |
| :--- | :--- |
| `products` | Core catalog items (`NEW_ARRIVALS`, `TOP_SELLING`, `RELATED`), pricing, ratings, category/dress-style metadata |
| `product_images` | Ordered gallery thumbnails and full-resolution product view URLs |
| `product_colors` | Available color swatches (`color_name`, `color_hex`) per product |
| `product_sizes` / `product_details` | `@ElementCollection` tables storing size options and garment specification bullets |
| `product_faqs` | Ordered product-specific Q&A entries |
| `reviews` | Both product-specific reviews (`product_id` set) and homepage featured testimonials (`featured = true`) |
| `promo_codes` | Active discount codes (`SAVE20` = 20%, `SAVE30` = 30%, `WELCOME10` = 10%) |
| `shop_orders` & `order_items` | Persisted checkout orders with server-computed subtotal, promo discount, delivery fee, and line-item snapshots |
| `newsletter_subscribers` | Unique email subscriptions captured from the footer newsletter form |

---

## REST API Documentation

All endpoints are served under `/api/v1` (interactive docs at `http://localhost:8081/swagger-ui/index.html` and OpenAPI JSON at `http://localhost:8081/v3/api-docs`):

| Method | Endpoint | Status | Description / Parameters |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/products/new-arrivals` | `200` | Fetch featured **New Arrivals** products for homepage |
| `GET` | `/api/v1/products/top-selling` | `200` | Fetch featured **Top Selling** products for homepage |
| `GET` | `/api/v1/products/search` | `200` | Search products by `q` across title, dress style, category, and subcategory |
| `GET` | `/api/v1/products` | `200` | Paginated category catalog (`category`, `subCategory`, `minPrice`, `maxPrice`, `color`, `size`, `dressStyle`, `sortBy`, `page`, `pageSize`) |
| `GET` | `/api/v1/products/{slug}` | `200` / `404` | Full product detail (`galleryImages`, `colors`, `sizes`, `detailsList`, `faqs`, `totalReviewsCount`) |
| `GET` | `/api/v1/products/{slug}/related` | `200` / `404` | Up to 4 related products for the PDP recommendations grid |
| `GET` | `/api/v1/products/{slug}/reviews` | `200` / `404` | Customer reviews for a specific product |
| `POST` | `/api/v1/products/{slug}/reviews` | `201` / `400` | Submit & persist a validated review (`customerName`, `rating` `1.0–5.0`, `comment`) |
| `GET` | `/api/v1/reviews/featured` | `200` | Featured reviews displayed in the homepage **Our Happy Customers** carousel |
| `POST` | `/api/v1/newsletter/subscribe` | `200` / `400` | Subscribe a validated email (`{ "email": "..." }`) |
| `POST` | `/api/v1/cart/promo` | `200` | Validate a promo code (`{ "code": "SAVE20" }`) and return discount rate |
| `POST` | `/api/v1/orders/checkout` | `201` / `400` | Re-verify product prices against PostgreSQL, apply promo discount & `$15` delivery fee, and persist `Order` + `OrderItem`s |

### Key Implementation & Security Highlights
- **Authoritative Server-Side Checkout Pricing**: `CartCheckoutService.placeOrder()` resolves each cart item against `ProductRepository` and recalculates `subtotal`, `discountAmount`, `deliveryFee`, and `total` on the server—rejecting unknown products with `400 Bad Request` and preventing client-side price tampering.
- **Validation & Global Error Handling**: Jakarta Bean Validation (`@Valid`, `@NotBlank`, `@Min`, `@Email`) combined with `GlobalExceptionHandler` produces structured `400` / `404` JSON error responses.
- **Container Hardening**: Both `backend/Dockerfile` and `frontend/Dockerfile` use multi-stage builds and run under dedicated non-root users (`appuser` and `nextjs`) with service healthchecks.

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
├── docs/
│   └── screenshots/
│       └── homepage.png                # Homepage UI screenshot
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
        ├── lib/                        # Live Spring Boot API client & UI filter constants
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
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8081/api/v1` | Spring Boot API base URL (browser requests) |
| `BACKEND_INTERNAL_URL` | `http://localhost:8081` | Server-side target for Next.js SSR & `/api/v1/*` rewrites |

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
3. Start the frontend (`npm run dev` in `frontend/`) so all storefront pages load live data from PostgreSQL via Spring Boot.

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

## API Integration Contract Reference

The frontend API service in [`frontend/src/lib/api.ts`](frontend/src/lib/api.ts) queries the live Spring Boot + PostgreSQL REST endpoints directly for all product listings, filters, search, reviews, promo validation, newsletter signups, and order checkout (with no mock data fallback).

See [`frontend/BACKEND_INTEGRATION.md`](frontend/BACKEND_INTEGRATION.md) for JSON DTO payload examples and CORS configuration notes.
