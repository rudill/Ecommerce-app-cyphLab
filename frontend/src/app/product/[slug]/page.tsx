import ProductDetailView from "@/components/pdp/ProductDetailView";

export const dynamic = "force-dynamic";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductSlugPage({
  params,
}: ProductSlugPageProps) {
  const { slug } = await params;
  return <ProductDetailView slug={slug} />;
}
