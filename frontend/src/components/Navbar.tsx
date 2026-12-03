"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { searchProducts } from "@/lib/api";
import type { ProductDTO } from "@/types/ecommerce";

export default function Navbar() {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { items: cartItems, totalCount: cartCount, subtotal } = useCart();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState<ProductDTO[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setShopOpen(false);
        setCartOpen(false);
        setProfileOpen(false);
        setSearchFocused(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      setSearching(false);
      return;
    }

    let cancelled = false;
    setSearching(true);
    const timer = setTimeout(async () => {
      const items = await searchProducts(trimmed);
      if (!cancelled) {
        setResults(items);
        setSearching(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query]);

  const showSearchResults = searchFocused && query.trim().length > 0;

  return (
    <header className="site-header" ref={headerRef}>
      <div className="navbar-inner">
        <div className="navbar-left">
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <Link href="/" className="brand-logo">
            SHOP.CO
          </Link>
        </div>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li className="nav-link-item">
              <button
                type="button"
                className="nav-dropdown-trigger"
                aria-expanded={shopOpen}
                onClick={() => setShopOpen((prev) => !prev)}
              >
                <span>Shop</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6L8 10L12 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {shopOpen && (
                <div className="shop-dropdown" role="menu">
                  <Link
                    href="/product/one-life-graphic-t-shirt"
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                  >
                    Featured T-shirt
                  </Link>
                  <Link
                    href="/#new-arrivals"
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                  >
                    New Arrivals
                  </Link>
                  <Link
                    href="/#top-selling"
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                  >
                    Top Selling
                  </Link>
                  <Link
                    href="/#dress-style"
                    role="menuitem"
                    onClick={() => setShopOpen(false)}
                  >
                    Browse by Dress Style
                  </Link>
                </div>
              )}
            </li>
            <li className="nav-link-item">
              <Link href="/#top-selling" className="nav-link">
                On Sale
              </Link>
            </li>
            <li className="nav-link-item">
              <Link href="/#new-arrivals" className="nav-link">
                New Arrivals
              </Link>
            </li>
            <li className="nav-link-item">
              <Link href="/#brands" className="nav-link">
                Brands
              </Link>
            </li>
          </ul>
        </nav>

        <div
          className={`search-wrapper ${
            mobileSearchOpen ? "search-wrapper--mobile-open" : ""
          }`}
        >
          <div className="search-box">
            <svg
              className="search-icon"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M16.5 16.5L21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="search"
              className="search-input"
              placeholder="Search for products..."
              aria-label="Search for products"
              value={query}
              onFocus={() => setSearchFocused(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchFocused(true);
              }}
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Clear search"
                onClick={() => {
                  setQuery("");
                  setResults([]);
                }}
              >
                ×
              </button>
            )}
          </div>

          {showSearchResults && (
            <div className="search-results-popover" role="listbox">
              {searching ? (
                <div className="search-empty">Searching products...</div>
              ) : results.length > 0 ? (
                results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="search-result-item"
                    onClick={() => {
                      setSearchFocused(false);
                      setMobileSearchOpen(false);
                    }}
                  >
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="search-result-thumb"
                    />
                    <div className="search-result-meta">
                      <span className="search-result-title">
                        {product.title}
                      </span>
                      <span className="search-result-price">
                        ${product.price}
                      </span>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="search-empty">
                  No products found for &ldquo;{query.trim()}&rdquo;.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="mobile-search-toggle"
            aria-label="Toggle search"
            onClick={() => {
              setMobileSearchOpen((prev) => !prev);
              setSearchFocused(true);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="7.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M16.5 16.5L21 21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Shopping cart"
            onClick={() => {
              setCartOpen((prev) => !prev);
              setProfileOpen(false);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.25 3.75H4.5L7.1 14.4C7.26 15.04 7.83 15.5 8.5 15.5H17.8C18.43 15.5 18.98 15.08 19.16 14.47L21 8H5.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.25" cy="19.5" r="1.5" fill="currentColor" />
              <circle cx="17.25" cy="19.5" r="1.5" fill="currentColor" />
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Account profile"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setCartOpen(false);
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="12"
                cy="12"
                r="9.25"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle
                cx="12"
                cy="9.25"
                r="2.75"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M6.7 18.2C7.8 15.9 9.75 14.75 12 14.75C14.25 14.75 16.2 15.9 17.3 18.2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {cartOpen && (
            <div className="mini-popover" role="dialog" aria-label="Cart">
              <p className="mini-popover-title">Your Cart ({cartCount})</p>
              {cartItems.length === 0 ? (
                <p>Your cart is empty. Browse New Arrivals to add items.</p>
              ) : (
                <>
                  <div className="cart-popover-items">
                    {cartItems.map((item) => (
                      <div
                        key={`${item.productId}-${item.colorName}-${item.size}`}
                        className="cart-popover-row"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="cart-popover-thumb"
                        />
                        <div className="cart-popover-meta">
                          <div className="cart-popover-name">{item.title}</div>
                          <div className="cart-popover-sub">
                            {item.colorName} / {item.size} × {item.quantity}
                          </div>
                        </div>
                        <span>${item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cart-popover-subtotal">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                </>
              )}
            </div>
          )}

          {profileOpen && (
            <div className="mini-popover" role="dialog" aria-label="Account">
              <p className="mini-popover-title">Account</p>
              <p>Sign in to manage orders and wishlist once backend auth is connected.</p>
            </div>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer mobile-drawer--open">
          <ul className="mobile-drawer-links">
            <li>
              <Link
                href="/product/one-life-graphic-t-shirt"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                href="/#top-selling"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                On Sale
              </Link>
            </li>
            <li>
              <Link
                href="/#new-arrivals"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                New Arrivals
              </Link>
            </li>
            <li>
              <Link
                href="/#brands"
                className="nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                Brands
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
