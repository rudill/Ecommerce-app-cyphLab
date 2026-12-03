import AnnouncementBar from "@/components/AnnouncementBar";
import BrandStrip from "@/components/BrandStrip";
import DressStyleSection from "@/components/DressStyleSection";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import NewsletterFooter from "@/components/NewsletterFooter";
import ProductSection from "@/components/ProductSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { MOCK_DRESS_STYLES } from "@/data/mockHomepageData";
import {
  getFeaturedReviews,
  getNewArrivals,
  getTopSelling,
} from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [newArrivals, topSelling, reviews] = await Promise.all([
    getNewArrivals(),
    getTopSelling(),
    getFeaturedReviews(),
  ]);

  return (
    <main>
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <BrandStrip />

      <ProductSection
        id="new-arrivals"
        title="NEW ARRIVALS"
        products={newArrivals}
        variant="new-arrivals"
      />

      <div className="section-divider-wrap">
        <hr className="section-divider" />
      </div>

      <ProductSection
        id="top-selling"
        title="TOP SELLING"
        products={topSelling}
        variant="top-selling"
      />

      <DressStyleSection styles={MOCK_DRESS_STYLES} />
      <TestimonialsSection reviews={reviews} />
      <NewsletterFooter />
    </main>
  );
}
