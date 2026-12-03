"use client";

import { useState } from "react";
import type { ProductGalleryImage } from "@/types/ecommerce";

interface ProductGalleryProps {
  images: ProductGalleryImage[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeImage = images[selectedIndex] || images[0];

  if (!activeImage) {
    return null;
  }

  return (
    <div className="pdp-gallery">
      <div className="pdp-thumbs" role="tablist" aria-label="Product views">
        {images.map((image, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={image.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${image.alt}`}
              className={`pdp-thumb-btn ${
                isActive ? "pdp-thumb-btn--active" : ""
              }`}
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={image.thumbUrl}
                alt={image.alt}
                className="pdp-thumb-img"
              />
            </button>
          );
        })}
      </div>

      <div className="pdp-main-image-wrap">
        <img
          key={activeImage.id}
          src={activeImage.fullUrl}
          alt={activeImage.alt}
          className="pdp-main-image"
        />
      </div>
    </div>
  );
}
