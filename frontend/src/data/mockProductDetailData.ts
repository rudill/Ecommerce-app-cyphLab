import { MOCK_NEW_ARRIVALS, MOCK_TOP_SELLING } from "@/data/mockHomepageData";
import type {
  ProductDetailDTO,
  ProductDTO,
  ProductReviewDTO,
} from "@/types/ecommerce";

export const MOCK_RELATED_PRODUCTS: ProductDTO[] = [
  {
    id: 101,
    slug: "polo-with-contrast-trims",
    title: "Polo with Contrast Trims",
    price: 212,
    originalPrice: 242,
    discountPercentage: 20,
    rating: 4.0,
    imageUrl: "/images/product-polo-contrast-trims.png",
    category: "RELATED",
    dressStyle: "CASUAL",
  },
  {
    id: 102,
    slug: "gradient-graphic-t-shirt",
    title: "Gradient Graphic T-shirt",
    price: 145,
    originalPrice: null,
    discountPercentage: null,
    rating: 3.5,
    imageUrl: "/images/product-gradient-graphic-tshirt.png",
    category: "RELATED",
    dressStyle: "CASUAL",
  },
  {
    id: 103,
    slug: "polo-with-tipping-details",
    title: "Polo with Tipping Details",
    price: 180,
    originalPrice: null,
    discountPercentage: null,
    rating: 4.5,
    imageUrl: "/images/product-polo-tipping-details.png",
    category: "RELATED",
    dressStyle: "FORMAL",
  },
  {
    id: 104,
    slug: "black-striped-t-shirt",
    title: "Black Striped T-shirt",
    price: 120,
    originalPrice: 150,
    discountPercentage: 30,
    rating: 5.0,
    imageUrl: "/images/product-black-striped-tshirt.png",
    category: "RELATED",
    dressStyle: "CASUAL",
  },
];

export const FLAGSHIP_PRODUCT: ProductDetailDTO = {
  id: 100,
  slug: "one-life-graphic-t-shirt",
  title: "One Life Graphic T-shirt",
  price: 260,
  originalPrice: 300,
  discountPercentage: 40,
  rating: 4.5,
  imageUrl: "/images/pdp-one-life-main.png",
  category: "TOP_SELLING",
  dressStyle: "CASUAL",
  description:
    "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/category/casual" },
    { label: "Men", href: "/category/casual" },
    { label: "T-shirts" },
  ],
  galleryImages: [
    {
      id: "front",
      thumbUrl: "/images/pdp-one-life-thumb-1.png",
      fullUrl: "/images/pdp-one-life-main.png",
      alt: "One Life Graphic T-shirt front view",
    },
    {
      id: "back",
      thumbUrl: "/images/pdp-one-life-thumb-2.png",
      fullUrl: "/images/pdp-one-life-thumb-2.png",
      alt: "One Life Graphic T-shirt back print view",
    },
    {
      id: "model",
      thumbUrl: "/images/pdp-one-life-thumb-3.png",
      fullUrl: "/images/pdp-one-life-thumb-3.png",
      alt: "Model wearing One Life Graphic T-shirt",
    },
  ],
  colors: [
    { name: "Olive", hex: "#4F4631" },
    { name: "Forest Green", hex: "#314F4A" },
    { name: "Navy", hex: "#31344F" },
  ],
  sizes: ["Small", "Medium", "Large", "X-Large"],
  defaultSize: "Large",
  totalReviewsCount: 451,
  detailsList: [
    "100% combed ring-spun organic cotton (240 GSM heavyweight jersey)",
    "Relaxed drop-shoulder silhouette with ribbed crew neckline",
    "High-density puff and water-based screen print artwork on front and back",
    "Pre-shrunk and enzyme-washed for a soft, lived-in handfeel",
    "Machine wash cold inside out; tumble dry low",
  ],
  faqs: [
    {
      question: "How does the sizing fit?",
      answer:
        "This tee features a slightly relaxed modern streetwear fit. Order your usual size for a clean drape, or size down if you prefer a closer trim.",
    },
    {
      question: "Will the graphic print fade after washing?",
      answer:
        "No. We use cured water-based and puff inks designed to stay crisp wash after wash when laundered cold inside out.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "Unworn items with original tags may be returned or exchanged within 30 days of delivery with free return shipping.",
    },
  ],
};

export const MOCK_PRODUCT_REVIEWS: ProductReviewDTO[] = [
  {
    id: 1,
    customerName: "Samantha D.",
    rating: 4.5,
    verified: true,
    comment:
      '"I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It\'s become my favorite go-to shirt."',
    postedAt: "Posted on August 14, 2023",
    isoDate: "2023-08-14",
  },
  {
    id: 2,
    customerName: "Alex M.",
    rating: 4.0,
    verified: true,
    comment:
      '"The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I\'m quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me."',
    postedAt: "Posted on August 15, 2023",
    isoDate: "2023-08-15",
  },
  {
    id: 3,
    customerName: "Ethan R.",
    rating: 3.5,
    verified: true,
    comment:
      '"This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer\'s touch in every aspect of this shirt."',
    postedAt: "Posted on August 16, 2023",
    isoDate: "2023-08-16",
  },
  {
    id: 4,
    customerName: "Olivia P.",
    rating: 4.0,
    verified: true,
    comment:
      '"As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It\'s evident that the designer poured their creativity into making this t-shirt stand out."',
    postedAt: "Posted on August 17, 2023",
    isoDate: "2023-08-17",
  },
  {
    id: 5,
    customerName: "Liam K.",
    rating: 4.0,
    verified: true,
    comment:
      '"This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer\'s skill. It\'s like wearing a piece of art that reflects my passion for both design and fashion."',
    postedAt: "Posted on August 18, 2023",
    isoDate: "2023-08-18",
  },
  {
    id: 6,
    customerName: "Ava H.",
    rating: 4.5,
    verified: true,
    comment:
      '"I\'m not just wearing a t-shirt; I\'m wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter."',
    postedAt: "Posted on August 19, 2023",
    isoDate: "2023-08-19",
  },
  {
    id: 7,
    customerName: "Noah B.",
    rating: 5.0,
    verified: true,
    comment:
      '"Heavyweight cotton feels substantial without being stiff. The olive tone pairs effortlessly with black denim and cargos."',
    postedAt: "Posted on August 21, 2023",
    isoDate: "2023-08-21",
  },
  {
    id: 8,
    customerName: "Maya T.",
    rating: 4.5,
    verified: true,
    comment:
      '"Bought the Large for an oversized look and it drapes cleanly right out of the package. Stitching and collar ribbing are super solid."',
    postedAt: "Posted on August 23, 2023",
    isoDate: "2023-08-23",
  },
];

export const ALL_CATALOG_PRODUCTS: ProductDTO[] = [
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
  },
  ...MOCK_NEW_ARRIVALS,
  ...MOCK_TOP_SELLING,
  ...MOCK_RELATED_PRODUCTS,
];

export function getMockProductDetailBySlug(slug: string): ProductDetailDTO {
  if (slug === FLAGSHIP_PRODUCT.slug) {
    return FLAGSHIP_PRODUCT;
  }

  const found = ALL_CATALOG_PRODUCTS.find((item) => item.slug === slug);
  if (!found) {
    return FLAGSHIP_PRODUCT;
  }

  return {
    ...found,
    description: `${found.title} is crafted from premium breathable materials, tailored for all-day comfort and effortless everyday styling.`,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/#new-arrivals" },
      { label: "Men", href: "/#top-selling" },
      { label: found.title },
    ],
    galleryImages: [
      {
        id: "main",
        thumbUrl: found.imageUrl,
        fullUrl: found.imageUrl,
        alt: `${found.title} front view`,
      },
      {
        id: "detail",
        thumbUrl: found.imageUrl,
        fullUrl: found.imageUrl,
        alt: `${found.title} studio detail`,
      },
      {
        id: "fit",
        thumbUrl: found.imageUrl,
        fullUrl: found.imageUrl,
        alt: `${found.title} styled look`,
      },
    ],
    colors: FLAGSHIP_PRODUCT.colors,
    sizes: FLAGSHIP_PRODUCT.sizes,
    defaultSize: "Large",
    totalReviewsCount: 451,
    detailsList: FLAGSHIP_PRODUCT.detailsList,
    faqs: FLAGSHIP_PRODUCT.faqs,
  };
}

export function getMockRelatedProductsForSlug(slug: string): ProductDTO[] {
  const filtered = MOCK_RELATED_PRODUCTS.filter((p) => p.slug !== slug);
  if (filtered.length === 4) {
    return filtered;
  }
  return [...filtered, MOCK_NEW_ARRIVALS[0]].slice(0, 4);
}
