"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = [
  ".brand-strip-inner .brand-wordmark",
  ".products-section .section-heading",
  ".products-grid .product-card",
  ".dress-style-container .section-heading",
  ".dress-style-grid .dress-style-card",
  ".testimonials-section",
  ".newsletter-banner",
  ".pdp-tabs-section",
  ".pdp-related-section .pdp-related-heading",
  ".pdp-related-grid .product-card",
  ".cart-summary-card",
].join(", ");

export default function MotionObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-cine", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.08,
      }
    );

    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.setAttribute("data-cine", "hidden");
        observer.observe(el);
      } else {
        el.setAttribute("data-cine", "visible");
      }
    }

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
