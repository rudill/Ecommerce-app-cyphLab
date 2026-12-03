import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import NewsletterFooter from "@/components/NewsletterFooter";
import CategoryBrowser from "@/components/category/CategoryBrowser";
import Breadcrumbs from "@/components/pdp/Breadcrumbs";
import { getCategoryDisplayTitle } from "@/data/mockCategoryData";
import { getCategoryProducts } from "@/lib/api";

interface CategoryPageViewProps {
  slug: string;
}

export default async function CategoryPageView({
  slug,
}: CategoryPageViewProps) {
  const categoryTitle = getCategoryDisplayTitle(slug);
  const initialData = await getCategoryProducts({
    categorySlug: slug,
    page: 1,
    pageSize: 9,
  });

  return (
    <main className="cat-page">
      <AnnouncementBar />
      <Navbar />

      <div className="pdp-header-divider-wrap">
        <hr className="pdp-header-divider" />
      </div>

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: categoryTitle }]}
      />

      <CategoryBrowser
        categorySlug={slug}
        categoryTitle={categoryTitle}
        initialData={initialData}
      />

      <NewsletterFooter />
    </main>
  );
}
