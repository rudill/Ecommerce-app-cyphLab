import type {
  ClothingSubCategory,
  DressStyleDTO,
  ProductColorOption,
} from "@/types/ecommerce";

export const DRESS_STYLES: DressStyleDTO[] = [
  {
    id: "casual",
    key: "CASUAL",
    label: "Casual",
    imageUrl: "/images/style-casual.png",
    size: "narrow",
  },
  {
    id: "formal",
    key: "FORMAL",
    label: "Formal",
    imageUrl: "/images/style-formal.png",
    size: "wide",
  },
  {
    id: "party",
    key: "PARTY",
    label: "Party",
    imageUrl: "/images/style-party.png",
    size: "wide",
  },
  {
    id: "gym",
    key: "GYM",
    label: "Gym",
    imageUrl: "/images/style-gym.png",
    size: "narrow",
  },
];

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
