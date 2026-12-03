import type { Metadata, Viewport } from "next";
import MotionObserver from "@/components/MotionObserver";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";
import "../styles/homepage.css";
import "../styles/product-detail.css";
import "../styles/category.css";
import "../styles/cart.css";
import "../styles/motion.css";

export const metadata: Metadata = {
  title: "SHOP.CO — Find Clothes That Matches Your Style",
  description:
    "Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.",
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "light" }} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light only" />
        <meta name="darkreader-lock" />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap"
        />
      </head>
      <body>
        <CartProvider>
          <MotionObserver />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
