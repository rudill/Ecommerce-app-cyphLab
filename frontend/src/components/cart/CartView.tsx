"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useCart } from "@/context/CartContext";
import { createCheckoutOrder, validatePromoCode } from "@/lib/api";

export default function CartView() {
  const {
    items,
    subtotal,
    discountRate,
    discountAmount,
    deliveryFee,
    total,
    appliedPromoCode,
    updateQuantity,
    removeItem,
    applyPromoDiscount,
    clearCart,
    restoreDemoCart,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);
  const [applyingPromo, setApplyingPromo] = useState(false);

  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderConfirmation, setOrderConfirmation] = useState<string | null>(
    null
  );

  const discountPercent = Math.round(discountRate * 100);

  const handlePromoSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setApplyingPromo(true);
    setPromoFeedback(null);
    setPromoError(false);

    const res = await validatePromoCode(promoInput);
    if (res.valid) {
      applyPromoDiscount(res.code, res.discountRate);
      setPromoFeedback(res.message);
      setPromoError(false);
    } else {
      setPromoFeedback(res.message);
      setPromoError(true);
    }
    setApplyingPromo(false);
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setCheckingOut(true);
    setCheckoutError(null);

    const res = await createCheckoutOrder({
      items,
      promoCode: appliedPromoCode,
      subtotal,
      discountAmount,
      deliveryFee,
      total,
    });

    if (res.success) {
      setOrderConfirmation(
        `${res.message} Order #${res.orderNumber} (Total: $${total}).`
      );
      clearCart();
    } else {
      setCheckoutError(res.message);
    }
    setCheckingOut(false);
  };

  return (
    <section className="cart-main-section" aria-labelledby="cart-heading">
      <div className="cart-container">
        <h1 id="cart-heading" className="cart-heading">
          YOUR CART
        </h1>

        <div className="cart-layout">
          <div>
            {items.length > 0 ? (
              <div className="cart-items-card">
                {items.map((item, idx) => (
                  <div
                    key={`${item.productId}-${item.colorName}-${item.size}`}
                  >
                    <article className="cart-item-row">
                      <Link
                        href={`/product/${item.slug}`}
                        className="cart-item-thumb-link"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="cart-item-thumb"
                        />
                      </Link>

                      <div className="cart-item-body">
                        <div className="cart-item-info">
                          <div>
                            <Link
                              href={`/product/${item.slug}`}
                              className="cart-item-title"
                            >
                              {item.title}
                            </Link>
                            <div className="cart-item-attrs">
                              <p className="cart-item-attr">
                                Size: <span>{item.size}</span>
                              </p>
                              <p className="cart-item-attr">
                                Color: <span>{item.colorName}</span>
                              </p>
                            </div>
                          </div>

                          <p className="cart-item-price">
                            ${item.price * item.quantity}
                          </p>
                        </div>

                        <div className="cart-item-actions">
                          <button
                            type="button"
                            className="cart-remove-btn"
                            aria-label={`Remove ${item.title} from cart`}
                            onClick={() =>
                              removeItem(
                                item.productId,
                                item.colorName,
                                item.size
                              )
                            }
                          >
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M9.5 3.5H14.5M4.5 6.5H19.5M17.5 6.5L16.9 17.5C16.84 18.62 15.91 19.5 14.79 19.5H9.21C8.09 19.5 7.16 18.62 7.1 17.5L6.5 6.5M10 10.5V15.5M14 10.5V15.5"
                                stroke="#FF3333"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>

                          <div
                            className="cart-qty-stepper"
                            aria-label={`Quantity for ${item.title}`}
                          >
                            <button
                              type="button"
                              className="cart-qty-btn"
                              aria-label={`Decrease quantity for ${item.title}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.colorName,
                                  item.size,
                                  item.quantity - 1
                                )
                              }
                            >
                              <svg
                                width="18"
                                height="18"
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

                            <span className="cart-qty-value">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              className="cart-qty-btn"
                              aria-label={`Increase quantity for ${item.title}`}
                              onClick={() =>
                                updateQuantity(
                                  item.productId,
                                  item.colorName,
                                  item.size,
                                  item.quantity + 1
                                )
                              }
                            >
                              <svg
                                width="18"
                                height="18"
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
                        </div>
                      </div>
                    </article>

                    {idx < items.length - 1 && (
                      <hr
                        className="cart-item-divider"
                        style={{ marginTop: "24px" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="cart-empty-card">
                <h2 className="cart-empty-title">
                  {orderConfirmation
                    ? "Thank you for your order!"
                    : "Your cart is empty"}
                </h2>
                <p className="cart-empty-text">
                  {orderConfirmation
                    ? orderConfirmation
                    : "Looks like you haven't added any items yet. Explore our latest styles or restore the sample items."}
                </p>
                <div className="cart-empty-actions">
                  <Link href="/category/casual" className="cart-promo-apply-btn" style={{ width: "auto", padding: "0 28px" }}>
                    Continue Shopping
                  </Link>
                  <button
                    type="button"
                    className="cart-secondary-btn"
                    onClick={() => {
                      setOrderConfirmation(null);
                      restoreDemoCart();
                    }}
                  >
                    Restore Demo Cart
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="cart-summary-card" aria-label="Order Summary">
            <h2 className="cart-summary-title">Order Summary</h2>

            <div className="cart-summary-rows">
              <div className="cart-summary-row">
                <span className="cart-summary-label">Subtotal</span>
                <span className="cart-summary-value">${subtotal}</span>
              </div>

              <div className="cart-summary-row">
                <span className="cart-summary-label">
                  Discount (-{discountPercent}%)
                </span>
                <span className="cart-summary-value cart-summary-value--discount">
                  -${discountAmount}
                </span>
              </div>

              <div className="cart-summary-row">
                <span className="cart-summary-label">Delivery Fee</span>
                <span className="cart-summary-value">${deliveryFee}</span>
              </div>

              <hr className="cart-summary-divider" />

              <div className="cart-summary-row">
                <span className="cart-summary-total-label">Total</span>
                <span className="cart-summary-total-value">${total}</span>
              </div>
            </div>

            <form
              className="cart-promo-form"
              onSubmit={handlePromoSubmit}
              noValidate
            >
              <div className="cart-promo-input-wrap">
                <svg
                  className="cart-promo-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 11.6V4.5C3.5 3.95 3.95 3.5 4.5 3.5H11.6C12.13 3.5 12.64 3.71 13.01 4.09L20.41 11.49C21.19 12.27 21.19 13.53 20.41 14.31L14.31 20.41C13.53 21.19 12.27 21.19 11.49 20.41L4.09 13.01C3.71 12.64 3.5 12.13 3.5 11.6Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <circle cx="8.25" cy="8.25" r="1.25" fill="currentColor" />
                </svg>

                <input
                  type="text"
                  className="cart-promo-input"
                  placeholder="Add promo code"
                  aria-label="Add promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="cart-promo-apply-btn"
                disabled={applyingPromo}
              >
                {applyingPromo ? "..." : "Apply"}
              </button>
            </form>

            {promoFeedback && (
              <p
                className={`cart-promo-feedback ${
                  promoError ? "cart-promo-feedback--error" : ""
                }`}
                role="status"
              >
                {promoFeedback}
              </p>
            )}

            <button
              type="button"
              className="cart-checkout-btn"
              disabled={items.length === 0 || checkingOut}
              onClick={handleCheckout}
            >
              <span>{checkingOut ? "Processing..." : "Go to Checkout"}</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12H19M19 12L13 6M19 12L13 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {checkoutError && (
              <p
                className="cart-promo-feedback cart-promo-feedback--error"
                role="alert"
              >
                {checkoutError}
              </p>
            )}

            {orderConfirmation && items.length > 0 && (
              <div className="cart-order-banner" role="status">
                {orderConfirmation}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
