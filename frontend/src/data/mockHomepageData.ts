import type {
  DressStyleDTO,
  ProductDTO,
  ReviewDTO,
} from "@/types/ecommerce";

export const MOCK_NEW_ARRIVALS: ProductDTO[] = [
  {
    id: 1,
    slug: "t-shirt-with-tape-details",
    title: "T-shirt with Tape Details",
    price: 120,
    originalPrice: null,
    discountPercentage: null,
    rating: 4.5,
    imageUrl: "/images/product-tape-tshirt.png",
    category: "NEW_ARRIVALS",
    dressStyle: "CASUAL",
  },
  {
    id: 2,
    slug: "skinny-fit-jeans",
    title: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    discountPercentage: 20,
    rating: 3.5,
    imageUrl: "/images/product-skinny-jeans.png",
    category: "NEW_ARRIVALS",
    dressStyle: "CASUAL",
  },
  {
    id: 3,
    slug: "checkered-shirt",
    title: "Checkered Shirt",
    price: 180,
    originalPrice: null,
    discountPercentage: null,
    rating: 4.5,
    imageUrl: "/images/product-checkered-shirt.png",
    category: "NEW_ARRIVALS",
    dressStyle: "CASUAL",
  },
  {
    id: 4,
    slug: "sleeve-striped-t-shirt",
    title: "Sleeve Striped T-shirt",
    price: 130,
    originalPrice: 160,
    discountPercentage: 30,
    rating: 4.5,
    imageUrl: "/images/product-sleeve-striped-tshirt.png",
    category: "NEW_ARRIVALS",
    dressStyle: "CASUAL",
  },
];

export const MOCK_TOP_SELLING: ProductDTO[] = [
  {
    id: 5,
    slug: "vertical-striped-shirt",
    title: "Vertical Striped Shirt",
    price: 212,
    originalPrice: 232,
    discountPercentage: 20,
    rating: 5.0,
    imageUrl: "/images/product-vertical-striped-shirt.png",
    category: "TOP_SELLING",
    dressStyle: "FORMAL",
  },
  {
    id: 6,
    slug: "courage-graphic-t-shirt",
    title: "Courage Graphic T-shirt",
    price: 145,
    originalPrice: null,
    discountPercentage: null,
    rating: 4.0,
    imageUrl: "/images/product-courage-tshirt.png",
    category: "TOP_SELLING",
    dressStyle: "CASUAL",
  },
  {
    id: 7,
    slug: "loose-fit-bermuda-shorts",
    title: "Loose Fit Bermuda Shorts",
    price: 80,
    originalPrice: null,
    discountPercentage: null,
    rating: 3.0,
    imageUrl: "/images/product-bermuda-shorts.png",
    category: "TOP_SELLING",
    dressStyle: "CASUAL",
  },
  {
    id: 8,
    slug: "faded-skinny-jeans",
    title: "Faded Skinny Jeans",
    price: 210,
    originalPrice: null,
    discountPercentage: null,
    rating: 4.5,
    imageUrl: "/images/product-faded-jeans.png",
    category: "TOP_SELLING",
    dressStyle: "CASUAL",
  },
];

export const MOCK_DRESS_STYLES: DressStyleDTO[] = [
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

export const MOCK_REVIEWS: ReviewDTO[] = [
  {
    id: 1,
    customerName: "Sarah M.",
    rating: 5,
    verified: true,
    comment:
      '"I\'m blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I\'ve bought has exceeded my expectations.”',
  },
  {
    id: 2,
    customerName: "Alex K.",
    rating: 5,
    verified: true,
    comment:
      '"Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.”',
  },
  {
    id: 3,
    customerName: "James L.",
    rating: 5,
    verified: true,
    comment:
      '"As someone who\'s always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”',
  },
  {
    id: 4,
    customerName: "Mooen",
    rating: 5,
    verified: true,
    comment:
      '"As someone who\'s always on the lookout for unique fashion pieces, I\'m thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.”',
  },
  {
    id: 5,
    customerName: "Elena R.",
    rating: 5,
    verified: true,
    comment:
      '"The fabric quality and tailored fit on every order have made Shop.co my go-to storefront. Shipping was fast and the sizing guide was spot on.”',
  },
];
