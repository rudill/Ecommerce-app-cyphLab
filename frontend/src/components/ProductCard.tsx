import Link from "next/link";
import StarRating from "@/components/StarRating";
import type { ProductDTO } from "@/types/ecommerce";

interface ProductCardProps {
  product: ProductDTO;
}

export default function ProductCard({ product }: ProductCardProps) {
  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price &&
    typeof product.discountPercentage === "number";

  return (
    <Link href={`/product/${product.slug}`} className="product-card">
      <div className="product-card-image-wrap">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="product-card-image"
        />
      </div>

      <h3 className="product-card-title">{product.title}</h3>

      <StarRating rating={product.rating} showScoreText />

      <div className="product-price-row">
        <span className="product-price-current">${product.price}</span>
        {hasDiscount && (
          <>
            <span className="product-price-original">
              ${product.originalPrice}
            </span>
            <span className="product-discount-pill">
              -{product.discountPercentage}%
            </span>
          </>
        )}
      </div>
    </Link>
  );
}
