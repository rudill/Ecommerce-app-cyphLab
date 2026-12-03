import CategoryPageView from "@/components/category/CategoryPageView";

interface CategorySlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategorySlugPage({
  params,
}: CategorySlugPageProps) {
  const { slug } = await params;
  return <CategoryPageView slug={slug} />;
}
