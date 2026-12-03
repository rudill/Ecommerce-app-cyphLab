import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import NewsletterFooter from "@/components/NewsletterFooter";
import Breadcrumbs from "@/components/pdp/Breadcrumbs";
import ProductGallery from "@/components/pdp/ProductGallery";
import ProductInfoPanel from "@/components/pdp/ProductInfoPanel";
import ProductTabs from "@/components/pdp/ProductTabs";
import RelatedProductsSection from "@/components/pdp/RelatedProductsSection";
import {
  getProductBySlug,
  getProductReviews,
  getRelatedProducts,
} from "@/lib/api";

interface ProductDetailViewProps {
  slug: string;
}

export default async function ProductDetailView({
  slug,
}: ProductDetailViewProps) {
  const [product, reviews, relatedProducts] = await Promise.all([
    getProductBySlug(slug),
    getProductReviews(slug),
    getRelatedProducts(slug),
  ]);

  return (
    <main className="pdp-page">
      <AnnouncementBar />
      <Navbar />

      <div className="pdp-header-divider-wrap">
        <hr className="pdp-header-divider" />
      </div>

      <Breadcrumbs items={product.breadcrumbs} />

      <section className="pdp-hero-section" aria-label="Product overview">
        <div className="pdp-hero-grid">
          <ProductGallery images={product.galleryImages} />
          <ProductInfoPanel product={product} />
        </div>
      </section>

      <ProductTabs
        slug={product.slug}
        totalReviewsCount={product.totalReviewsCount}
        initialReviews={reviews}
        detailsList={product.detailsList}
        faqs={product.faqs}
      />

      <RelatedProductsSection products={relatedProducts} />

      <NewsletterFooter />
    </main>
  );
}
