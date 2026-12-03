import {
  getMockCategoryProducts,
} from "@/data/mockCategoryData";
import {
  MOCK_NEW_ARRIVALS,
  MOCK_REVIEWS,
  MOCK_TOP_SELLING,
} from "@/data/mockHomepageData";
import {
  ALL_CATALOG_PRODUCTS,
  getMockProductDetailBySlug,
  getMockRelatedProductsForSlug,
  MOCK_PRODUCT_REVIEWS,
} from "@/data/mockProductDetailData";
import type {
  CategoryFilterParams,
  CheckoutRequest,
  CheckoutResponse,
  CreateReviewRequest,
  NewsletterSubscribeRequest,
  NewsletterSubscribeResponse,
  PaginatedProductsResponse,
  ProductDetailDTO,
  ProductDTO,
  ProductReviewDTO,
  PromoCodeValidationResponse,
  ReviewDTO,
} from "@/types/ecommerce";

function getApiBaseUrl(): string {
  if (typeof window === "undefined" && process.env.BACKEND_INTERNAL_URL) {
    return `${process.env.BACKEND_INTERNAL_URL.replace(/\/$/, "")}/api/v1`;
  }
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8081/api/v1";
}

const USE_MOCK_DATA =
  (process.env.NEXT_PUBLIC_USE_MOCK_DATA ?? "true").toLowerCase() !== "false";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`API error ${response.status} for ${path}`);
  }

  return (await response.json()) as T;
}

export async function getNewArrivals(): Promise<ProductDTO[]> {
  if (USE_MOCK_DATA) {
    return MOCK_NEW_ARRIVALS;
  }

  try {
    return await fetchJson<ProductDTO[]>("/products/new-arrivals");
  } catch {
    return MOCK_NEW_ARRIVALS;
  }
}

export async function getTopSelling(): Promise<ProductDTO[]> {
  if (USE_MOCK_DATA) {
    return MOCK_TOP_SELLING;
  }

  try {
    return await fetchJson<ProductDTO[]>("/products/top-selling");
  } catch {
    return MOCK_TOP_SELLING;
  }
}

export async function searchProducts(query: string): Promise<ProductDTO[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const filterLocal = () =>
    ALL_CATALOG_PRODUCTS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalized) ||
        item.dressStyle.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized)
    );

  if (USE_MOCK_DATA) {
    return filterLocal();
  }

  try {
    return await fetchJson<ProductDTO[]>(
      `/products/search?q=${encodeURIComponent(query.trim())}`
    );
  } catch {
    return filterLocal();
  }
}

export async function getFeaturedReviews(): Promise<ReviewDTO[]> {
  if (USE_MOCK_DATA) {
    return MOCK_REVIEWS;
  }

  try {
    return await fetchJson<ReviewDTO[]>("/reviews/featured");
  } catch {
    return MOCK_REVIEWS;
  }
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetailDTO> {
  if (USE_MOCK_DATA) {
    return getMockProductDetailBySlug(slug);
  }

  try {
    return await fetchJson<ProductDetailDTO>(
      `/products/${encodeURIComponent(slug)}`
    );
  } catch {
    return getMockProductDetailBySlug(slug);
  }
}

export async function getRelatedProducts(slug: string): Promise<ProductDTO[]> {
  if (USE_MOCK_DATA) {
    return getMockRelatedProductsForSlug(slug);
  }

  try {
    return await fetchJson<ProductDTO[]>(
      `/products/${encodeURIComponent(slug)}/related`
    );
  } catch {
    return getMockRelatedProductsForSlug(slug);
  }
}

export async function getProductReviews(
  slug: string
): Promise<ProductReviewDTO[]> {
  if (USE_MOCK_DATA) {
    return MOCK_PRODUCT_REVIEWS;
  }

  try {
    return await fetchJson<ProductReviewDTO[]>(
      `/products/${encodeURIComponent(slug)}/reviews`
    );
  } catch {
    return MOCK_PRODUCT_REVIEWS;
  }
}

export async function submitProductReview(
  slug: string,
  payload: CreateReviewRequest
): Promise<ProductReviewDTO> {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const localReview: ProductReviewDTO = {
    id: Date.now(),
    customerName: payload.customerName.trim(),
    rating: payload.rating,
    verified: true,
    comment: `"${payload.comment.trim()}"`,
    postedAt: `Posted on ${formattedDate}`,
    isoDate: today.toISOString().slice(0, 10),
  };

  if (USE_MOCK_DATA) {
    return localReview;
  }

  try {
    return await fetchJson<ProductReviewDTO>(
      `/products/${encodeURIComponent(slug)}/reviews`,
      {
        method: "POST",
        body: JSON.stringify(payload),
      }
    );
  } catch {
    return localReview;
  }
}

export async function getCategoryProducts(
  params: CategoryFilterParams
): Promise<PaginatedProductsResponse> {
  if (USE_MOCK_DATA) {
    return getMockCategoryProducts(params);
  }

  const query = new URLSearchParams();
  query.set("category", params.categorySlug);
  if (params.subCategory) query.set("subCategory", params.subCategory);
  if (typeof params.minPrice === "number")
    query.set("minPrice", String(params.minPrice));
  if (typeof params.maxPrice === "number")
    query.set("maxPrice", String(params.maxPrice));
  if (params.colorHex) query.set("color", params.colorHex);
  if (params.size) query.set("size", params.size);
  if (params.dressStyle) query.set("dressStyle", params.dressStyle);
  if (params.sortBy) query.set("sortBy", params.sortBy);
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));

  try {
    return await fetchJson<PaginatedProductsResponse>(
      `/products?${query.toString()}`
    );
  } catch {
    return getMockCategoryProducts(params);
  }
}

export async function validatePromoCode(
  code: string
): Promise<PromoCodeValidationResponse> {
  const normalized = code.trim().toUpperCase();
  const mockRates: Record<string, number> = {
    SAVE20: 0.2,
    SHOP20: 0.2,
    SAVE30: 0.3,
    WELCOME10: 0.1,
  };

  if (!normalized) {
    return {
      valid: false,
      code: "",
      discountRate: 0,
      message: "Please enter a promo code.",
    };
  }

  const localValidate = (): PromoCodeValidationResponse => {
    const rate = mockRates[normalized];
    if (!rate) {
      return {
        valid: false,
        code: normalized,
        discountRate: 0,
        message: "Invalid promo code. Try SAVE20, SAVE30, or WELCOME10.",
      };
    }
    return {
      valid: true,
      code: normalized,
      discountRate: rate,
      message: `Promo code ${normalized} (-${Math.round(rate * 100)}%) applied!`,
    };
  };

  if (USE_MOCK_DATA) {
    return localValidate();
  }

  try {
    return await fetchJson<PromoCodeValidationResponse>("/cart/promo", {
      method: "POST",
      body: JSON.stringify({ code: normalized }),
    });
  } catch {
    return localValidate();
  }
}

export async function createCheckoutOrder(
  payload: CheckoutRequest
): Promise<CheckoutResponse> {
  const localOrder = (): CheckoutResponse => ({
    success: true,
    orderNumber: `SHP-${Math.floor(100000 + Math.random() * 900000)}`,
    message: "Order placed successfully! Thank you for shopping with SHOP.CO.",
  });

  if (USE_MOCK_DATA) {
    return localOrder();
  }

  try {
    return await fetchJson<CheckoutResponse>("/orders/checkout", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch {
    return localOrder();
  }
}

export async function subscribeNewsletter(
  payload: NewsletterSubscribeRequest
): Promise<NewsletterSubscribeResponse> {
  const email = payload.email.trim();
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValidEmail) {
    return {
      subscribed: false,
      message: "Please enter a valid email address.",
    };
  }

  if (USE_MOCK_DATA) {
    return {
      subscribed: true,
      message: "Thanks for subscribing! Your 20% offer updates are on the way.",
    };
  }

  try {
    return await fetchJson<NewsletterSubscribeResponse>(
      "/newsletter/subscribe",
      {
        method: "POST",
        body: JSON.stringify({ email }),
      }
    );
  } catch {
    return {
      subscribed: false,
      message: "Unable to reach the server right now. Please try again later.",
    };
  }
}
