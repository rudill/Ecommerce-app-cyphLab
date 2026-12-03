# Spring Boot + PostgreSQL Backend Integration Contract

This Next.js frontend is pre-configured to connect to a Spring Boot REST API backed by PostgreSQL.

## Environment Variables

Update `frontend/.env.local` when the Spring Boot service is running:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api/v1
NEXT_PUBLIC_USE_MOCK_DATA=false
BACKEND_INTERNAL_URL=http://localhost:8080
```

`next.config.ts` also proxies `/api/v1/*` to `BACKEND_INTERNAL_URL` so client-side requests can avoid CORS issues if needed.

---

## Expected REST Endpoints

### 1. New Arrivals
- **GET** `/api/v1/products/new-arrivals`
- **Response (`ProductDTO[]`)**:
```json
[
  {
    "id": 1,
    "slug": "t-shirt-with-tape-details",
    "title": "T-shirt with Tape Details",
    "price": 120,
    "originalPrice": null,
    "discountPercentage": null,
    "rating": 4.5,
    "imageUrl": "/images/product-tape-tshirt.png",
    "category": "NEW_ARRIVALS",
    "dressStyle": "CASUAL"
  }
]
```

### 2. Top Selling
- **GET** `/api/v1/products/top-selling`
- **Response (`ProductDTO[]`)**: Same schema as above with `"category": "TOP_SELLING"`.

### 3. Search Products
- **GET** `/api/v1/products/search?q={query}`
- **Response (`ProductDTO[]`)**: Matching products filtered by `title`, `category`, or `dressStyle`.

### 4. Product Detail by Slug
- **GET** `/api/v1/products/{slug}`
- **Response (`ProductDetailDTO`)**:
```json
{
  "id": 100,
  "slug": "one-life-graphic-t-shirt",
  "title": "One Life Graphic T-shirt",
  "price": 260,
  "originalPrice": 300,
  "discountPercentage": 40,
  "rating": 4.5,
  "imageUrl": "/images/pdp-one-life-main.png",
  "category": "TOP_SELLING",
  "dressStyle": "CASUAL",
  "description": "This graphic t-shirt which is perfect for any occasion...",
  "galleryImages": [
    { "id": "front", "thumbUrl": "/images/pdp-one-life-thumb-1.png", "fullUrl": "/images/pdp-one-life-main.png", "alt": "Front view" }
  ],
  "colors": [
    { "name": "Olive", "hex": "#4F4631" },
    { "name": "Forest Green", "hex": "#314F4A" },
    { "name": "Navy", "hex": "#31344F" }
  ],
  "sizes": ["Small", "Medium", "Large", "X-Large"],
  "defaultSize": "Large",
  "totalReviewsCount": 451,
  "detailsList": ["100% combed ring-spun organic cotton"],
  "faqs": [{ "question": "How does the sizing fit?", "answer": "Relaxed fit." }]
}
```

### 5. Related Products
- **GET** `/api/v1/products/{slug}/related`
- **Response (`ProductDTO[]`)**: Returns 4 related products for the "You Might Also Like" section.

### 6. Product Reviews (List & Create)
- **GET** `/api/v1/products/{slug}/reviews`
- **Response (`ProductReviewDTO[]`)**:
```json
[
  {
    "id": 1,
    "customerName": "Samantha D.",
    "rating": 4.5,
    "verified": true,
    "comment": "\"I absolutely love this t-shirt!...\"",
    "postedAt": "Posted on August 14, 2023",
    "isoDate": "2023-08-14"
  }
]
```
- **POST** `/api/v1/products/{slug}/reviews`
- **Request (`CreateReviewRequest`)**: `{ "customerName": "Alex", "rating": 5, "comment": "Great fit!" }`
- **Response (`ProductReviewDTO`)**: Persisted review record.

### 7. Featured Customer Reviews
- **GET** `/api/v1/reviews/featured`
- **Response (`ReviewDTO[]`)**

### 8. Newsletter Subscription
- **POST** `/api/v1/newsletter/subscribe`
- **Request (`NewsletterSubscribeRequest`)**: `{ "email": "customer@example.com" }`
- **Response (`NewsletterSubscribeResponse`)**: `{ "subscribed": true, "message": "Thanks for subscribing!" }`

---

## Suggested PostgreSQL Schema

```sql
CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    slug VARCHAR(150) NOT NULL UNIQUE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    original_price NUMERIC(10, 2),
    discount_percentage INTEGER,
    rating NUMERIC(2, 1) NOT NULL DEFAULT 0.0,
    image_url VARCHAR(500) NOT NULL,
    category VARCHAR(50) NOT NULL,      -- 'NEW_ARRIVALS' | 'TOP_SELLING' | 'RELATED'
    dress_style VARCHAR(50) NOT NULL,   -- 'CASUAL' | 'FORMAL' | 'PARTY' | 'GYM'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE product_variants (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    color_name VARCHAR(60) NOT NULL,
    color_hex VARCHAR(16) NOT NULL,
    size_label VARCHAR(30) NOT NULL,
    stock_qty INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE product_images (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    thumb_url VARCHAR(500) NOT NULL,
    full_url VARCHAR(500) NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE reviews (
    id BIGSERIAL PRIMARY KEY,
    product_id BIGINT REFERENCES products(id) ON DELETE CASCADE,
    customer_name VARCHAR(120) NOT NULL,
    rating NUMERIC(2, 1) NOT NULL CHECK (rating BETWEEN 1.0 AND 5.0),
    verified BOOLEAN NOT NULL DEFAULT TRUE,
    comment TEXT NOT NULL,
    featured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE newsletter_subscribers (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

## Spring Boot CORS Note
If calling `NEXT_PUBLIC_API_BASE_URL` directly from the browser on `http://localhost:3000`, enable CORS for `http://localhost:3000` in Spring Boot (`@CrossOrigin(origins = "http://localhost:3000")` or global `WebMvcConfigurer`).
