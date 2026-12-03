import ProductDetailView from "@/components/pdp/ProductDetailView";
import { FLAGSHIP_PRODUCT } from "@/data/mockProductDetailData";

export default function ProductPage() {
  return <ProductDetailView slug={FLAGSHIP_PRODUCT.slug} />;
}
