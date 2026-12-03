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

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getApiBaseUrl(): string {
  if (typeof window === "undefined" && process.env.BACKEND_INTERNAL_URL) {
    return `${process.env.BACKEND_INTERNAL_URL.replace(/\/$/, "")}/api/v1`;
  }
  return process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8081/api/v1";
}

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
    let errorMessage = `API error ${response.status} for ${path}`;
    try {
      const errorBody = (await response.json()) as {
        message?: string;
        error?: string;
      };
      const detail = errorBody?.message || errorBody?.error;
      if (detail) {
        errorMessage = detail;
      }
    } catch {
      // Preserve HTTP status fallback message when body is not JSON
    }
    throw new ApiError(errorMessage, response.status);
  }

  return (await response.json()) as T;
}

export async function getNewArrivals(): Promise<ProductDTO[]> {
  return fetchJson<ProductDTO[]>("/products/new-arrivals");
}

export async function getTopSelling(): Promise<ProductDTO[]> {
  return fetchJson<ProductDTO[]>("/products/top-selling");
}

export async function searchProducts(query: string): Promise<ProductDTO[]> {
  const trimmed = query.trim();
  if (!trimmed) {
    return [];
  }

  return fetchJson<ProductDTO[]>(
    `/products/search?q=${encodeURIComponent(trimmed)}`
  );
}

export async function getFeaturedReviews(): Promise<ReviewDTO[]> {
  return fetchJson<ReviewDTO[]>("/reviews/featured");
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDetailDTO> {
  return fetchJson<ProductDetailDTO>(`/products/${encodeURIComponent(slug)}`);
}

export async function getRelatedProducts(slug: string): Promise<ProductDTO[]> {
  return fetchJson<ProductDTO[]>(
    `/products/${encodeURIComponent(slug)}/related`
  );
}

export async function getProductReviews(
  slug: string
): Promise<ProductReviewDTO[]> {
  return fetchJson<ProductReviewDTO[]>(
    `/products/${encodeURIComponent(slug)}/reviews`
  );
}

export async function submitProductReview(
  slug: string,
  payload: CreateReviewRequest
): Promise<ProductReviewDTO> {
  return fetchJson<ProductReviewDTO>(
    `/products/${encodeURIComponent(slug)}/reviews`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    }
  );
}

export async function getCategoryProducts(
  params: CategoryFilterParams
): Promise<PaginatedProductsResponse> {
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

  return fetchJson<PaginatedProductsResponse>(`/products?${query.toString()}`);
}

export async function validatePromoCode(
  code: string
): Promise<PromoCodeValidationResponse> {
  const normalized = code.trim().toUpperCase();

  if (!normalized) {
    return {
      valid: false,
      code: "",
      discountRate: 0,
      message: "Please enter a promo code.",
    };
  }

  try {
    return await fetchJson<PromoCodeValidationResponse>("/cart/promo", {
      method: "POST",
      body: JSON.stringify({ code: normalized }),
    });
  } catch (err) {
    return {
      valid: false,
      code: normalized,
      discountRate: 0,
      message:
        err instanceof Error
          ? err.message
          : "Unable to validate promo code right now.",
    };
  }
}

export async function createCheckoutOrder(
  payload: CheckoutRequest
): Promise<CheckoutResponse> {
  try {
    return await fetchJson<CheckoutResponse>("/orders/checkout", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch (err) {
    return {
      success: false,
      orderNumber: "",
      message:
        err instanceof Error
          ? err.message
          : "Unable to place order right now. Please check backend connectivity.",
    };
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

  try {
    return await fetchJson<NewsletterSubscribeResponse>(
      "/newsletter/subscribe",
      {
        method: "POST",
        body: JSON.stringify({ email }),
      }
    );
  } catch (err) {
    return {
      subscribed: false,
      message:
        err instanceof Error
          ? err.message
          : "Unable to reach the server right now. Please try again later.",
    };
  }
}
