"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { getCategoryProducts } from "@/lib/api";
import {
  CATEGORY_COLORS,
  CATEGORY_DRESS_STYLES,
  CATEGORY_SIZES,
  CATEGORY_SUBCATEGORIES,
} from "@/lib/catalogConstants";
import type {
  CategorySortOption,
  ClothingSubCategory,
  PaginatedProductsResponse,
} from "@/types/ecommerce";

interface CategoryBrowserProps {
  categorySlug: string;
  categoryTitle: string;
  initialData: PaginatedProductsResponse;
}

const SORT_LABELS: Record<CategorySortOption, string> = {
  popular: "Most Popular",
  price_asc: "Price: Low to High",
  price_desc: "Price: High to Low",
  rating: "Highest Rated",
};

const PRICE_MIN_LIMIT = 0;
const PRICE_MAX_LIMIT = 300;

export default function CategoryBrowser({
  categorySlug,
  categoryTitle,
  initialData,
}: CategoryBrowserProps) {
  // Draft filter controls (match screenshot defaults on initial render)
  const [draftSubCategory, setDraftSubCategory] =
    useState<ClothingSubCategory | null>(null);
  const [draftMinPrice, setDraftMinPrice] = useState(50);
  const [draftMaxPrice, setDraftMaxPrice] = useState(200);
  const [draftColor, setDraftColor] = useState<string | null>("#063AF5");
  const [draftSize, setDraftSize] = useState<string | null>("Large");
  const [draftDressStyle, setDraftDressStyle] = useState<string | null>(null);

  // Applied filters (empty initially so all 9 products in the screenshot render on load)
  const [hasAppliedFilters, setHasAppliedFilters] = useState(false);
  const [appliedSubCategory, setAppliedSubCategory] =
    useState<ClothingSubCategory | null>(null);
  const [appliedMinPrice, setAppliedMinPrice] = useState<number | undefined>(
    undefined
  );
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number | undefined>(
    undefined
  );
  const [appliedColor, setAppliedColor] = useState<string | null>(null);
  const [appliedSize, setAppliedSize] = useState<string | null>(null);
  const [appliedDressStyle, setAppliedDressStyle] = useState<string | null>(
    null
  );

  // Collapsible filter sections
  const [openSections, setOpenSections] = useState({
    price: true,
    colors: true,
    size: true,
    dressStyle: true,
  });

  const [sortBy, setSortBy] = useState<CategorySortOption>("popular");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(initialData.page);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [catalogResult, setCatalogResult] =
    useState<PaginatedProductsResponse>(initialData);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);

  useEffect(() => {
    if (!hasAppliedFilters && sortBy === "popular" && currentPage === 1) {
      setCatalogResult(initialData);
      setCatalogError(null);
      setLoadingCatalog(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoadingCatalog(true);
      setCatalogError(null);
      try {
        const data = await getCategoryProducts({
          categorySlug,
          subCategory: appliedSubCategory,
          minPrice: appliedMinPrice,
          maxPrice: appliedMaxPrice,
          colorHex: appliedColor,
          size: appliedSize,
          dressStyle: appliedDressStyle,
          sortBy,
          page: currentPage,
          pageSize: 9,
        });
        if (!cancelled) {
          setCatalogResult(data);
        }
      } catch (err) {
        if (!cancelled) {
          setCatalogError(
            err instanceof Error
              ? err.message
              : "Failed to load products from backend."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingCatalog(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    hasAppliedFilters,
    sortBy,
    currentPage,
    initialData,
    categorySlug,
    appliedSubCategory,
    appliedMinPrice,
    appliedMaxPrice,
    appliedColor,
    appliedSize,
    appliedDressStyle,
  ]);

  const handleApplyFilter = () => {
    setHasAppliedFilters(true);
    setAppliedSubCategory(draftSubCategory);
    setAppliedMinPrice(draftMinPrice);
    setAppliedMaxPrice(draftMaxPrice);
    setAppliedColor(draftColor);
    setAppliedSize(draftSize);
    setAppliedDressStyle(draftDressStyle);
    setCurrentPage(1);
    setMobileFilterOpen(false);
  };

  const handleResetFilters = () => {
    setDraftSubCategory(null);
    setDraftMinPrice(50);
    setDraftMaxPrice(200);
    setDraftColor("#063AF5");
    setDraftSize("Large");
    setDraftDressStyle(null);

    setHasAppliedFilters(false);
    setAppliedSubCategory(null);
    setAppliedMinPrice(undefined);
    setAppliedMaxPrice(undefined);
    setAppliedColor(null);
    setAppliedSize(null);
    setAppliedDressStyle(null);
    setSortBy("popular");
    setCurrentPage(1);
  };

  const handleSubCategorySelect = (sub: ClothingSubCategory) => {
    const next = draftSubCategory === sub ? null : sub;
    setDraftSubCategory(next);
    setHasAppliedFilters(true);
    setAppliedSubCategory(next);
    setCurrentPage(1);
  };

  const handleDressStyleSelect = (styleLabel: string) => {
    const next = draftDressStyle === styleLabel ? null : styleLabel;
    setDraftDressStyle(next);
    setHasAppliedFilters(true);
    setAppliedDressStyle(next);
    setCurrentPage(1);
  };

  const minPercent = (draftMinPrice / PRICE_MAX_LIMIT) * 100;
  const maxPercent = (draftMaxPrice / PRICE_MAX_LIMIT) * 100;

  const pageTokens: (number | "ellipsis")[] =
    catalogResult.totalPages >= 10
      ? [1, 2, 3, "ellipsis", 8, 9, 10]
      : Array.from({ length: catalogResult.totalPages }, (_, i) => i + 1);

  return (
    <section className="cat-main-section" aria-label={`${categoryTitle} catalog`}>
      <div
        className={`cat-drawer-backdrop ${
          mobileFilterOpen ? "cat-drawer-backdrop--open" : ""
        }`}
        onClick={() => setMobileFilterOpen(false)}
      />

      <div className="cat-layout">
        <aside
          className={`cat-sidebar ${
            mobileFilterOpen ? "cat-sidebar--mobile-open" : ""
          }`}
          aria-label="Product filters"
        >
          <div className="cat-sidebar-header">
            <h2 className="cat-sidebar-title">Filters</h2>
            <span className="cat-sidebar-icon" aria-hidden="true">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 7H20M7 12H17M10 17H14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>

            <button
              type="button"
              className="cat-sidebar-close-btn"
              aria-label="Close filters"
              onClick={() => setMobileFilterOpen(false)}
            >
              ×
            </button>
          </div>

          <hr className="cat-sidebar-divider" />

          <div className="cat-filter-list">
            {CATEGORY_SUBCATEGORIES.map((sub) => {
              const isSelected =
                hasAppliedFilters && appliedSubCategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  className={`cat-filter-row-btn ${
                    isSelected ? "cat-filter-row-btn--active" : ""
                  }`}
                  onClick={() => handleSubCategorySelect(sub)}
                >
                  <span>{sub}</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          <hr className="cat-sidebar-divider" />

          <div className="cat-section-body">
            <button
              type="button"
              className="cat-section-toggle"
              aria-expanded={openSections.price}
              onClick={() =>
                setOpenSections((prev) => ({ ...prev, price: !prev.price }))
              }
            >
              <span>Price</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={`cat-section-chevron ${
                  !openSections.price ? "cat-section-chevron--collapsed" : ""
                }`}
              >
                <path
                  d="M4 10L8 6L12 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openSections.price && (
              <div className="cat-price-slider-wrap">
                <div className="cat-price-track-area">
                  <div className="cat-price-track-bg" />
                  <div
                    className="cat-price-track-fill"
                    style={{
                      left: `${minPercent}%`,
                      width: `${Math.max(0, maxPercent - minPercent)}%`,
                    }}
                  />
                  <input
                    type="range"
                    min={PRICE_MIN_LIMIT}
                    max={PRICE_MAX_LIMIT}
                    step={5}
                    value={draftMinPrice}
                    aria-label="Minimum price"
                    className="cat-range-input"
                    onChange={(e) => {
                      const val = Math.min(
                        Number(e.target.value),
                        draftMaxPrice - 15
                      );
                      setDraftMinPrice(val);
                    }}
                  />
                  <input
                    type="range"
                    min={PRICE_MIN_LIMIT}
                    max={PRICE_MAX_LIMIT}
                    step={5}
                    value={draftMaxPrice}
                    aria-label="Maximum price"
                    className="cat-range-input"
                    onChange={(e) => {
                      const val = Math.max(
                        Number(e.target.value),
                        draftMinPrice + 15
                      );
                      setDraftMaxPrice(val);
                    }}
                  />
                </div>

                <div className="cat-price-labels">
                  <span
                    className="cat-price-label"
                    style={{ left: `${Math.max(10, minPercent)}%` }}
                  >
                    ${draftMinPrice}
                  </span>
                  <span
                    className="cat-price-label"
                    style={{ left: `${Math.min(90, maxPercent)}%` }}
                  >
                    ${draftMaxPrice}
                  </span>
                </div>
              </div>
            )}
          </div>

          <hr className="cat-sidebar-divider" />

          <div className="cat-section-body">
            <button
              type="button"
              className="cat-section-toggle"
              aria-expanded={openSections.colors}
              onClick={() =>
                setOpenSections((prev) => ({ ...prev, colors: !prev.colors }))
              }
            >
              <span>Colors</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={`cat-section-chevron ${
                  !openSections.colors ? "cat-section-chevron--collapsed" : ""
                }`}
              >
                <path
                  d="M4 10L8 6L12 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openSections.colors && (
              <div
                className="cat-colors-grid"
                role="radiogroup"
                aria-label="Filter by color"
              >
                {CATEGORY_COLORS.map((color) => {
                  const isActive = draftColor === color.hex;
                  const isWhite = color.hex.toUpperCase() === "#FFFFFF";
                  const isBlack = color.hex.toUpperCase() === "#000000";
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      aria-label={color.name}
                      className={`cat-color-swatch ${
                        isBlack ? "cat-color-swatch--black" : ""
                      } ${isActive ? "cat-color-swatch--active" : ""}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() =>
                        setDraftColor((prev) =>
                          prev === color.hex ? null : color.hex
                        )
                      }
                    >
                      {isActive && (
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.2 8.2L6.4 11.4L12.8 4.8"
                            stroke={isWhite ? "#000000" : "#FFFFFF"}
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
            )}
          </div>

          <hr className="cat-sidebar-divider" />

          <div className="cat-section-body">
            <button
              type="button"
              className="cat-section-toggle"
              aria-expanded={openSections.size}
              onClick={() =>
                setOpenSections((prev) => ({ ...prev, size: !prev.size }))
              }
            >
              <span>Size</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={`cat-section-chevron ${
                  !openSections.size ? "cat-section-chevron--collapsed" : ""
                }`}
              >
                <path
                  d="M4 10L8 6L12 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openSections.size && (
              <div
                className="cat-sizes-wrap"
                role="radiogroup"
                aria-label="Filter by size"
              >
                {CATEGORY_SIZES.map((size) => {
                  const isActive = draftSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      className={`cat-size-pill ${
                        isActive ? "cat-size-pill--active" : ""
                      }`}
                      onClick={() =>
                        setDraftSize((prev) => (prev === size ? null : size))
                      }
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <hr className="cat-sidebar-divider" />

          <div className="cat-section-body">
            <button
              type="button"
              className="cat-section-toggle"
              aria-expanded={openSections.dressStyle}
              onClick={() =>
                setOpenSections((prev) => ({
                  ...prev,
                  dressStyle: !prev.dressStyle,
                }))
              }
            >
              <span>Dress Style</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className={`cat-section-chevron ${
                  !openSections.dressStyle
                    ? "cat-section-chevron--collapsed"
                    : ""
                }`}
              >
                <path
                  d="M4 10L8 6L12 10"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {openSections.dressStyle && (
              <div className="cat-filter-list">
                {CATEGORY_DRESS_STYLES.map((style) => {
                  const isSelected =
                    hasAppliedFilters && appliedDressStyle === style.label;
                  return (
                    <button
                      key={style.slug}
                      type="button"
                      className={`cat-filter-row-btn ${
                        isSelected ? "cat-filter-row-btn--active" : ""
                      }`}
                      onClick={() => handleDressStyleSelect(style.label)}
                    >
                      <span>{style.label}</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 4L10 8L6 12"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            className="cat-apply-btn"
            onClick={handleApplyFilter}
          >
            Apply Filter
          </button>

          {hasAppliedFilters && (
            <button
              type="button"
              className="cat-reset-btn"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          )}
        </aside>

        <div className="cat-content">
          <div className="cat-header-row">
            <div className="cat-title-group">
              <h1 className="cat-title">{categoryTitle}</h1>
            </div>

            <div className="cat-meta-controls">
              <span className="cat-showing-text">
                Showing {catalogResult.showingStart}-{catalogResult.showingEnd}{" "}
                of {catalogResult.totalCatalogCount} Products
              </span>

              <div className="cat-sort-wrap">
                <button
                  type="button"
                  className="cat-sort-trigger"
                  aria-expanded={sortMenuOpen}
                  onClick={() => setSortMenuOpen((prev) => !prev)}
                >
                  <span>
                    Sort by: <strong>{SORT_LABELS[sortBy]}</strong>
                  </span>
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

                {sortMenuOpen && (
                  <div className="cat-sort-menu" role="menu">
                    {(Object.keys(SORT_LABELS) as CategorySortOption[]).map(
                      (option) => (
                        <button
                          key={option}
                          type="button"
                          role="menuitem"
                          className={`cat-sort-option ${
                            sortBy === option ? "cat-sort-option--active" : ""
                          }`}
                          onClick={() => {
                            setSortBy(option);
                            setSortMenuOpen(false);
                            setCurrentPage(1);
                          }}
                        >
                          {SORT_LABELS[option]}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="cat-mobile-filter-btn"
                aria-label="Open filters"
                onClick={() => setMobileFilterOpen(true)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 7H20M7 12H17M10 17H14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          {catalogError && (
            <p className="cat-showing-text" style={{ color: "#FF3333", marginBottom: "16px" }} role="alert">
              {catalogError}
            </p>
          )}

          {loadingCatalog && (
            <p className="cat-showing-text" style={{ marginBottom: "16px" }} role="status">
              Updating catalog from server...
            </p>
          )}

          {catalogResult.items.length > 0 ? (
            <div className="cat-products-grid">
              {catalogResult.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="cat-empty-state">
              <p>No products match your selected filters.</p>
              <button
                type="button"
                className="cat-apply-btn"
                style={{ maxWidth: "180px" }}
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>
            </div>
          )}

          <hr className="cat-grid-divider" />

          <nav className="cat-pagination" aria-label="Pagination">
            <button
              type="button"
              className="cat-page-nav-btn"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M15.833 10H4.167M4.167 10L10 15.833M4.167 10L10 4.167"
                  stroke="currentColor"
                  strokeWidth="1.67"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Previous</span>
            </button>

            <div className="cat-page-numbers">
              {pageTokens.map((token, idx) =>
                token === "ellipsis" ? (
                  <span key={`ellipsis-${idx}`} className="cat-page-ellipsis">
                    ...
                  </span>
                ) : (
                  <button
                    key={token}
                    type="button"
                    aria-current={currentPage === token ? "page" : undefined}
                    className={`cat-page-num-btn ${
                      currentPage === token ? "cat-page-num-btn--active" : ""
                    }`}
                    onClick={() => setCurrentPage(token)}
                  >
                    {token}
                  </button>
                )
              )}
            </div>

            <button
              type="button"
              className="cat-page-nav-btn"
              disabled={currentPage >= catalogResult.totalPages}
              onClick={() =>
                setCurrentPage((p) =>
                  Math.min(catalogResult.totalPages, p + 1)
                )
              }
            >
              <span>Next</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4.167 10H15.833M15.833 10L10 4.167M15.833 10L10 15.833"
                  stroke="currentColor"
                  strokeWidth="1.67"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
