import ProductCard from "@/components/ProductCard";
import type { ProductDTO } from "@/types/ecommerce";

interface RelatedProductsSectionProps {
  products: ProductDTO[];
}

export default function RelatedProductsSection({
  products,
}: RelatedProductsSectionProps) {
  return (
    <section
      className="pdp-related-section"
      aria-labelledby="related-products-heading"
    >
      <h2 id="related-products-heading" className="section-heading">
        YOU MIGHT ALSO LIKE
      </h2>

      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
