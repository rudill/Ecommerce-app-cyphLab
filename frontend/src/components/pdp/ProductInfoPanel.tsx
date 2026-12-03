"use client";

import { useState } from "react";
import StarRating from "@/components/StarRating";
import { useCart } from "@/context/CartContext";
import type { ProductDetailDTO } from "@/types/ecommerce";

interface ProductInfoPanelProps {
  product: ProductDetailDTO;
}

export default function ProductInfoPanel({ product }: ProductInfoPanelProps) {
  const { addItem } = useCart();

  const [selectedColor, setSelectedColor] = useState(
    product.colors[0] || { name: "Default", hex: "#4F4631" }
  );
  const [selectedSize, setSelectedSize] = useState(
    product.defaultSize || product.sizes[2] || product.sizes[0] || "Large"
  );
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price &&
    typeof product.discountPercentage === "number";

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      imageUrl: product.imageUrl,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      size: selectedSize,
      quantity,
    });
    setAddedFeedback(
      `Added ${quantity} × ${product.title} (${selectedColor.name}, ${selectedSize}) to cart.`
    );
  };

  return (
    <div className="pdp-info-panel">
      <h1 className="pdp-title">{product.title}</h1>

      <div className="pdp-rating-wrap">
        <StarRating rating={product.rating} showScoreText starSize={24.7} />
      </div>

      <div className="pdp-price-row">
        <span className="pdp-price-current">${product.price}</span>
        {hasDiscount && (
          <>
            <span className="pdp-price-original">
              ${product.originalPrice}
            </span>
            <span className="pdp-discount-pill">
              -{product.discountPercentage}%
            </span>
          </>
        )}
      </div>

      <p className="pdp-description">{product.description}</p>

      <hr className="pdp-divider" />

      <div>
        <p className="pdp-option-label">Select Colors</p>
        <div
          className="pdp-color-list"
          role="radiogroup"
          aria-label="Select Colors"
        >
          {product.colors.map((color) => {
            const isSelected = color.name === selectedColor.name;
            return (
              <button
                key={color.name}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={color.name}
                className={`pdp-color-swatch ${
                  isSelected ? "pdp-color-swatch--active" : ""
                }`}
                style={{ backgroundColor: color.hex }}
                onClick={() => setSelectedColor(color)}
              >
                {isSelected && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3.2 8.2L6.4 11.4L12.8 4.8"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="pdp-divider" />

      <div>
        <p className="pdp-option-label">Choose Size</p>
        <div
          className="pdp-size-list"
          role="radiogroup"
          aria-label="Choose Size"
        >
          {product.sizes.map((size) => {
            const isSelected = size === selectedSize;
            return (
              <button
                key={size}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`pdp-size-pill ${
                  isSelected ? "pdp-size-pill--active" : ""
                }`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="pdp-divider" />

      <div className="pdp-actions-row">
        <div className="pdp-qty-stepper" aria-label="Quantity selector">
          <button
            type="button"
            className="pdp-qty-btn"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 10H16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <span className="pdp-qty-value" aria-live="polite">
            {quantity}
          </span>

          <button
            type="button"
            className="pdp-qty-btn"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 4V16M4 10H16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="pdp-add-to-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>

      {addedFeedback && (
        <p className="pdp-added-feedback" role="status">
          {addedFeedback}
        </p>
      )}
    </div>
  );
}
