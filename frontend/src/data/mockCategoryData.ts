import { MOCK_NEW_ARRIVALS, MOCK_TOP_SELLING } from "@/data/mockHomepageData";
import {
  FLAGSHIP_PRODUCT,
  MOCK_RELATED_PRODUCTS,
} from "@/data/mockProductDetailData";
import type {
  CategoryFilterParams,
  ClothingSubCategory,
  PaginatedProductsResponse,
  ProductColorOption,
  ProductDTO,
} from "@/types/ecommerce";

export const CATEGORY_SUBCATEGORIES: ClothingSubCategory[] = [
  "T-shirts",
  "Shorts",
  "Shirts",
  "Hoodie",
  "Jeans",
];

export const CATEGORY_DRESS_STYLES = [
  { label: "Casual", slug: "casual" },
  { label: "Formal", slug: "formal" },
  { label: "Party", slug: "party" },
  { label: "Gym", slug: "gym" },
];

export const CATEGORY_COLORS: ProductColorOption[] = [
  { name: "Green", hex: "#00C12B" },
  { name: "Red", hex: "#F50606" },
  { name: "Yellow", hex: "#F5DD06" },
  { name: "Orange", hex: "#F57906" },
  { name: "Cyan", hex: "#06CAF5" },
  { name: "Blue", hex: "#063AF5" },
  { name: "Purple", hex: "#7D06F5" },
  { name: "Pink", hex: "#F506A4" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Black", hex: "#000000" },
];

export const CATEGORY_SIZES: string[] = [
  "XX-Small",
  "X-Small",
  "Small",
  "Medium",
  "Large",
  "X-Large",
  "XX-Large",
  "3X-Large",
  "4X-Large",
];

const PRODUCT_METADATA_BY_SLUG: Record<
  string,
  { subCategory: ClothingSubCategory; colors: string[]; sizes: string[] }
> = {
  "gradient-graphic-t-shirt": {
    subCategory: "T-shirts",
    colors: ["#FFFFFF", "#F506A4", "#06CAF5"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
  "polo-with-tipping-details": {
    subCategory: "T-shirts",
    colors: ["#F50606", "#000000", "#FFFFFF"],
    sizes: ["Medium", "Large", "X-Large", "XX-Large"],
  },
  "black-striped-t-shirt": {
    subCategory: "T-shirts",
    colors: ["#000000", "#FFFFFF", "#063AF5"],
    sizes: ["XX-Small", "X-Small", "Small", "Medium", "Large"],
  },
  "skinny-fit-jeans": {
    subCategory: "Jeans",
    colors: ["#063AF5", "#000000"],
    sizes: ["Small", "Medium", "Large", "X-Large", "XX-Large"],
  },
  "checkered-shirt": {
    subCategory: "Shirts",
    colors: ["#F50606", "#063AF5", "#FFFFFF"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
  "sleeve-striped-t-shirt": {
    subCategory: "T-shirts",
    colors: ["#F57906", "#000000"],
    sizes: ["X-Small", "Small", "Medium", "Large", "X-Large"],
  },
  "vertical-striped-shirt": {
    subCategory: "Shirts",
    colors: ["#00C12B", "#000000"],
    sizes: ["Medium", "Large", "X-Large", "XX-Large", "3X-Large"],
  },
  "courage-graphic-t-shirt": {
    subCategory: "T-shirts",
    colors: ["#F57906", "#06CAF5", "#F5DD06"],
    sizes: ["Small", "Medium", "Large", "X-Large", "4X-Large"],
  },
  "loose-fit-bermuda-shorts": {
    subCategory: "Shorts",
    colors: ["#063AF5", "#06CAF5"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
  "t-shirt-with-tape-details": {
    subCategory: "T-shirts",
    colors: ["#000000", "#FFFFFF"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
  "faded-skinny-jeans": {
    subCategory: "Jeans",
    colors: ["#000000", "#063AF5"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
  "polo-with-contrast-trims": {
    subCategory: "T-shirts",
    colors: ["#063AF5", "#06CAF5", "#FFFFFF"],
    sizes: ["Medium", "Large", "X-Large"],
  },
  "one-life-graphic-t-shirt": {
    subCategory: "T-shirts",
    colors: ["#00C12B", "#000000", "#063AF5"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
  },
};

function enrichProduct(product: ProductDTO): ProductDTO {
  const meta = PRODUCT_METADATA_BY_SLUG[product.slug];
  return {
    ...product,
    subCategory: meta?.subCategory ?? "T-shirts",
    colorHexes: meta?.colors ?? ["#000000", "#063AF5"],
    sizes: meta?.sizes ?? ["Small", "Medium", "Large", "X-Large"],
  };
}

// Exact 9 products and 3x3 order matching D:\ecom ss\Category Page\Category Page.png
export const CASUAL_CATEGORY_PRODUCTS: ProductDTO[] = [
  MOCK_RELATED_PRODUCTS[1], // Gradient Graphic T-shirt ($145)
  MOCK_RELATED_PRODUCTS[2], // Polo with Tipping Details ($180)
  MOCK_RELATED_PRODUCTS[3], // Black Striped T-shirt ($120)
  MOCK_NEW_ARRIVALS[1], // Skinny Fit Jeans ($240)
  MOCK_NEW_ARRIVALS[2], // Checkered Shirt ($180)
  MOCK_NEW_ARRIVALS[3], // Sleeve Striped T-shirt ($130)
  MOCK_TOP_SELLING[0], // Vertical Striped Shirt ($212)
  MOCK_TOP_SELLING[1], // Courage Graphic T-shirt ($145)
  MOCK_TOP_SELLING[2], // Loose Fit Bermuda Shorts ($80)
].map(enrichProduct);

const EXTRA_CATALOG_PRODUCTS: ProductDTO[] = [
  MOCK_NEW_ARRIVALS[0], // T-shirt with Tape Details
  MOCK_TOP_SELLING[3], // Faded Skinny Jeans
  MOCK_RELATED_PRODUCTS[0], // Polo with Contrast Trims
  {
    id: FLAGSHIP_PRODUCT.id,
    slug: FLAGSHIP_PRODUCT.slug,
    title: FLAGSHIP_PRODUCT.title,
    price: FLAGSHIP_PRODUCT.price,
    originalPrice: FLAGSHIP_PRODUCT.originalPrice,
    discountPercentage: FLAGSHIP_PRODUCT.discountPercentage,
    rating: FLAGSHIP_PRODUCT.rating,
    imageUrl: FLAGSHIP_PRODUCT.imageUrl,
    category: FLAGSHIP_PRODUCT.category,
    dressStyle: FLAGSHIP_PRODUCT.dressStyle,
  }, // One Life Graphic T-shirt
].map(enrichProduct);

export const FULL_CATEGORY_CATALOG: ProductDTO[] = [
  ...CASUAL_CATEGORY_PRODUCTS,
  ...EXTRA_CATALOG_PRODUCTS,
];

const CATEGORY_TITLES: Record<string, string> = {
  casual: "Casual",
  formal: "Formal",
  party: "Party",
  gym: "Gym",
  "new-arrivals": "New Arrivals",
  "top-selling": "Top Selling",
  "on-sale": "On Sale",
  "t-shirts": "T-shirts",
  shorts: "Shorts",
  shirts: "Shirts",
  hoodie: "Hoodie",
  jeans: "Jeans",
};

export function getCategoryDisplayTitle(slug: string): string {
  const key = slug.toLowerCase();
  if (CATEGORY_TITLES[key]) {
    return CATEGORY_TITLES[key];
  }
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getMockCategoryProducts(
  params: CategoryFilterParams
): PaginatedProductsResponse {
  const slug = params.categorySlug.toLowerCase();
  const pageSize = params.pageSize ?? 9;
  const page = Math.max(1, params.page ?? 1);

  const hasExplicitFilter =
    Boolean(params.subCategory) ||
    typeof params.minPrice === "number" ||
    typeof params.maxPrice === "number" ||
    Boolean(params.colorHex) ||
    Boolean(params.size) ||
    Boolean(params.dressStyle);

  let pool: ProductDTO[];
  if (slug === "casual" && !hasExplicitFilter) {
    pool = [...CASUAL_CATEGORY_PRODUCTS];
  } else if (slug === "new-arrivals") {
    pool = MOCK_NEW_ARRIVALS.map(enrichProduct);
  } else if (slug === "top-selling") {
    pool = MOCK_TOP_SELLING.map(enrichProduct);
  } else if (slug === "on-sale") {
    pool = FULL_CATEGORY_CATALOG.filter(
      (item) => typeof item.discountPercentage === "number"
    );
  } else if (slug === "formal") {
    pool = FULL_CATEGORY_CATALOG.filter(
      (item) => item.dressStyle === "FORMAL" || item.subCategory === "Shirts"
    );
  } else if (slug === "party") {
    pool = FULL_CATEGORY_CATALOG.filter((item) => item.price >= 145);
  } else if (slug === "gym") {
    pool = FULL_CATEGORY_CATALOG.filter(
      (item) =>
        item.subCategory === "T-shirts" || item.subCategory === "Shorts"
    );
  } else if (
    ["t-shirts", "shorts", "shirts", "hoodie", "jeans"].includes(slug)
  ) {
    pool = FULL_CATEGORY_CATALOG.filter(
      (item) => item.subCategory?.toLowerCase() === slug
    );
  } else {
    pool = [...FULL_CATEGORY_CATALOG];
  }

  if (params.subCategory) {
    pool = pool.filter((item) => item.subCategory === params.subCategory);
  }
  if (typeof params.minPrice === "number") {
    pool = pool.filter((item) => item.price >= (params.minPrice ?? 0));
  }
  if (typeof params.maxPrice === "number") {
    pool = pool.filter((item) => item.price <= (params.maxPrice ?? 500));
  }
  if (params.colorHex) {
    const targetHex = params.colorHex.toUpperCase();
    pool = pool.filter((item) =>
      item.colorHexes?.some((c) => c.toUpperCase() === targetHex)
    );
  }
  if (params.size) {
    pool = pool.filter((item) => item.sizes?.includes(params.size ?? ""));
  }
  if (params.dressStyle) {
    const styleKey = params.dressStyle.toUpperCase();
    if (styleKey === "CASUAL") {
      pool = pool.filter((item) => item.dressStyle === "CASUAL");
    } else if (styleKey === "FORMAL") {
      pool = pool.filter(
        (item) => item.dressStyle === "FORMAL" || item.subCategory === "Shirts"
      );
    } else if (styleKey === "PARTY") {
      pool = pool.filter((item) => item.price >= 145);
    } else if (styleKey === "GYM") {
      pool = pool.filter(
        (item) =>
          item.subCategory === "T-shirts" || item.subCategory === "Shorts"
      );
    }
  }

  const sortBy = params.sortBy ?? "popular";
  if (sortBy === "price_asc") {
    pool.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price_desc") {
    pool.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    pool.sort((a, b) => b.rating - a.rating);
  }

  const totalItems = pool.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const items = pool.slice(startIndex, startIndex + pageSize);

  const isDefaultCasualView =
    slug === "casual" &&
    !hasExplicitFilter &&
    sortBy === "popular" &&
    safePage === 1;

  return {
    items,
    totalItems,
    showingStart: totalItems === 0 ? 0 : startIndex + 1,
    showingEnd: isDefaultCasualView
      ? 10
      : Math.min(startIndex + items.length, totalItems),
    totalCatalogCount: isDefaultCasualView ? 100 : totalItems,
    page: safePage,
    totalPages: isDefaultCasualView ? 10 : totalPages,
  };
}
