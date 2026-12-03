export type ProductCategory = "NEW_ARRIVALS" | "TOP_SELLING" | "RELATED";

export type DressStyleKey = "CASUAL" | "FORMAL" | "PARTY" | "GYM";

export type ClothingSubCategory =
  | "T-shirts"
  | "Shorts"
  | "Shirts"
  | "Hoodie"
  | "Jeans";

export type CategorySortOption =
  | "popular"
  | "price_asc"
  | "price_desc"
  | "rating";

export interface ProductDTO {
  id: number;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number | null;
  discountPercentage?: number | null;
  rating: number;
  imageUrl: string;
  category: ProductCategory;
  dressStyle: DressStyleKey;
  subCategory?: ClothingSubCategory;
  colorHexes?: string[];
  sizes?: string[];
}

export interface ReviewDTO {
  id: number;
  customerName: string;
  rating: number;
  verified: boolean;
  comment: string;
}

export interface DressStyleDTO {
  id: string;
  key: DressStyleKey;
  label: string;
  imageUrl: string;
  size: "narrow" | "wide";
}

export interface NewsletterSubscribeRequest {
  email: string;
}

export interface NewsletterSubscribeResponse {
  subscribed: boolean;
  message: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductGalleryImage {
  id: string;
  thumbUrl: string;
  fullUrl: string;
  alt: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductDetailDTO extends ProductDTO {
  description: string;
  breadcrumbs: { label: string; href?: string }[];
  galleryImages: ProductGalleryImage[];
  colors: ProductColorOption[];
  sizes: string[];
  defaultSize: string;
  totalReviewsCount: number;
  detailsList: string[];
  faqs: ProductFaqItem[];
}

export interface ProductReviewDTO extends ReviewDTO {
  postedAt: string;
  isoDate: string;
}

export interface CreateReviewRequest {
  customerName: string;
  rating: number;
  comment: string;
}

export interface CartItem {
  productId: number;
  slug: string;
  title: string;
  price: number;
  imageUrl: string;
  colorName: string;
  colorHex: string;
  size: string;
  quantity: number;
}

export interface CategoryFilterParams {
  categorySlug: string;
  subCategory?: ClothingSubCategory | null;
  minPrice?: number;
  maxPrice?: number;
  colorHex?: string | null;
  size?: string | null;
  dressStyle?: string | null;
  sortBy?: CategorySortOption;
  page?: number;
  pageSize?: number;
}

export interface PaginatedProductsResponse {
  items: ProductDTO[];
  totalItems: number;
  showingStart: number;
  showingEnd: number;
  totalCatalogCount: number;
  page: number;
  totalPages: number;
}

export interface PromoCodeValidationResponse {
  valid: boolean;
  code: string;
  discountRate: number;
  message: string;
}

export interface CheckoutRequest {
  items: CartItem[];
  promoCode?: string | null;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  total: number;
}

export interface CheckoutResponse {
  success: boolean;
  orderNumber: string;
  message: string;
}
