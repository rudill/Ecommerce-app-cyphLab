import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import NewsletterFooter from "@/components/NewsletterFooter";
import CartView from "@/components/cart/CartView";
import Breadcrumbs from "@/components/pdp/Breadcrumbs";

export default function CartPage() {
  return (
    <main className="cart-page">
      <AnnouncementBar />
      <Navbar />

      <div className="pdp-header-divider-wrap">
        <hr className="pdp-header-divider" />
      </div>

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Cart" }]} />

      <CartView />

      <NewsletterFooter />
    </main>
  );
}
