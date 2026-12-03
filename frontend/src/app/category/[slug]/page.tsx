import CategoryPageView from "@/components/category/CategoryPageView";

export const dynamic = "force-dynamic";

interface CategorySlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategorySlugPage({
  params,
}: CategorySlugPageProps) {
  const { slug } = await params;
  return <CategoryPageView slug={slug} />;
}
