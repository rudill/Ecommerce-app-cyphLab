import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import type { ProductDTO } from "@/types/ecommerce";

interface ProductSectionProps {
  id: string;
  title: string;
  products: ProductDTO[];
  variant?: "new-arrivals" | "top-selling";
}

export default function ProductSection({
  id,
  title,
  products,
  variant = "new-arrivals",
}: ProductSectionProps) {
  const sectionClass =
    variant === "top-selling"
      ? "products-section products-section--top-selling"
      : "products-section";

  const viewAllHref =
    variant === "new-arrivals" ? "/category/new-arrivals" : "/category/casual";

  return (
    <section id={id} className={sectionClass} aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`} className="section-heading">
        {title}
      </h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="section-cta-wrap">
        <Link href={viewAllHref} className="view-all-btn">
          View All
        </Link>
      </div>
    </section>
  );
}
