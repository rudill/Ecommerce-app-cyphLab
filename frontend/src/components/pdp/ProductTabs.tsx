"use client";

import { FormEvent, useMemo, useState } from "react";
import StarRating from "@/components/StarRating";
import { submitProductReview } from "@/lib/api";
import type { ProductFaqItem, ProductReviewDTO } from "@/types/ecommerce";

interface ProductTabsProps {
  slug: string;
  totalReviewsCount: number;
  initialReviews: ProductReviewDTO[];
  detailsList: string[];
  faqs: ProductFaqItem[];
}

type ActiveTab = "details" | "reviews" | "faqs";
type SortOption = "latest" | "highest" | "lowest" | "oldest";

const SORT_LABELS: Record<SortOption, string> = {
  latest: "Latest",
  highest: "Highest Rated",
  lowest: "Lowest Rated",
  oldest: "Oldest",
};

export default function ProductTabs({
  slug,
  totalReviewsCount,
  initialReviews,
  detailsList,
  faqs,
}: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>("reviews");
  const [reviews, setReviews] = useState<ProductReviewDTO[]>(initialReviews);
  const [displayCount, setDisplayCount] = useState(6);

  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  const [filterOpen, setFilterOpen] = useState(false);
  const [minRating, setMinRating] = useState<number | null>(null);

  const [writeOpen, setWriteOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const filteredAndSorted = useMemo(() => {
    const filtered =
      minRating === null
        ? [...reviews]
        : reviews.filter((item) => item.rating >= minRating);

    if (sortBy === "highest") {
      return filtered.sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === "lowest") {
      return filtered.sort((a, b) => a.rating - b.rating);
    }
    if (sortBy === "oldest") {
      return filtered.sort((a, b) => a.isoDate.localeCompare(b.isoDate));
    }
    return filtered.sort(
      (a, b) => b.isoDate.localeCompare(a.isoDate) || b.id - a.id
    );
  }, [reviews, minRating, sortBy]);

  const visibleReviews = filteredAndSorted.slice(0, displayCount);
  const hasMore = displayCount < filteredAndSorted.length;

  const handleSubmitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const created = await submitProductReview(slug, {
        customerName: reviewerName,
        rating: reviewerRating,
        comment: reviewerComment,
      });

      setReviews((prev) => [created, ...prev]);
      setReviewerName("");
      setReviewerRating(5);
      setReviewerComment("");
      setWriteOpen(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Failed to submit review. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="pdp-tabs-section" aria-label="Product information">
      <div className="pdp-tabs-container">
        <div className="pdp-tab-bar" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "details"}
            className={`pdp-tab-btn ${
              activeTab === "details" ? "pdp-tab-btn--active" : ""
            }`}
            onClick={() => setActiveTab("details")}
          >
            Product Details
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "reviews"}
            className={`pdp-tab-btn ${
              activeTab === "reviews" ? "pdp-tab-btn--active" : ""
            }`}
            onClick={() => setActiveTab("reviews")}
          >
            Rating &amp; Reviews
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "faqs"}
            className={`pdp-tab-btn ${
              activeTab === "faqs" ? "pdp-tab-btn--active" : ""
            }`}
            onClick={() => setActiveTab("faqs")}
          >
            FAQs
          </button>
        </div>

        {activeTab === "reviews" && (
          <div role="tabpanel" aria-label="Rating and Reviews">
            <div className="pdp-reviews-toolbar">
              <div className="pdp-reviews-heading-group">
                <h2 className="pdp-reviews-title">All Reviews</h2>
                <span className="pdp-reviews-count">
                  ({totalReviewsCount + (reviews.length - initialReviews.length)})
                </span>
              </div>

              <div className="pdp-reviews-controls">
                <button
                  type="button"
                  className={`pdp-filter-btn ${
                    filterOpen ? "pdp-filter-btn--active" : ""
                  }`}
                  aria-label="Filter reviews"
                  aria-expanded={filterOpen}
                  onClick={() => setFilterOpen((prev) => !prev)}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 7H20M7 12H17M10 17H14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <div className="pdp-sort-wrap">
                  <button
                    type="button"
                    className="pdp-sort-btn"
                    aria-expanded={sortMenuOpen}
                    onClick={() => setSortMenuOpen((prev) => !prev)}
                  >
                    <span>{SORT_LABELS[sortBy]}</span>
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
                    <div className="pdp-sort-menu" role="menu">
                      {(Object.keys(SORT_LABELS) as SortOption[]).map(
                        (option) => (
                          <button
                            key={option}
                            type="button"
                            role="menuitem"
                            className={`pdp-sort-option ${
                              sortBy === option ? "pdp-sort-option--active" : ""
                            }`}
                            onClick={() => {
                              setSortBy(option);
                              setSortMenuOpen(false);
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
                  className="pdp-write-review-btn"
                  onClick={() => setWriteOpen((prev) => !prev)}
                >
                  Write a Review
                </button>
              </div>
            </div>

            {filterOpen && (
              <div className="pdp-filter-strip" aria-label="Rating filters">
                <span className="pdp-option-label">Filter by rating:</span>
                {[
                  { label: "All", val: null },
                  { label: "4.5+ Stars", val: 4.5 },
                  { label: "4.0+ Stars", val: 4.0 },
                  { label: "3.5+ Stars", val: 3.5 },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    className={`pdp-filter-chip ${
                      minRating === chip.val ? "pdp-filter-chip--active" : ""
                    }`}
                    onClick={() => setMinRating(chip.val)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            )}

            {writeOpen && (
              <form className="pdp-review-form" onSubmit={handleSubmitReview}>
                <div className="pdp-review-form-row">
                  <input
                    type="text"
                    className="pdp-review-input"
                    placeholder="Your name (e.g. Jordan P.)"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    required
                  />
                  <select
                    className="pdp-review-select"
                    aria-label="Rating"
                    value={reviewerRating}
                    onChange={(e) => setReviewerRating(Number(e.target.value))}
                  >
                    <option value={5}>5.0 Stars</option>
                    <option value={4.5}>4.5 Stars</option>
                    <option value={4}>4.0 Stars</option>
                    <option value={3.5}>3.5 Stars</option>
                    <option value={3}>3.0 Stars</option>
                  </select>
                </div>

                <textarea
                  className="pdp-review-textarea"
                  placeholder="Share your thoughts on fit, fabric, and style..."
                  value={reviewerComment}
                  onChange={(e) => setReviewerComment(e.target.value)}
                  required
                />

                {submitError && (
                  <p
                    style={{
                      color: "#FF3333",
                      fontSize: "14px",
                      margin: "4px 0",
                    }}
                    role="alert"
                  >
                    {submitError}
                  </p>
                )}

                <div className="pdp-review-form-actions">
                  <button
                    type="button"
                    className="pdp-size-pill"
                    onClick={() => setWriteOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="pdp-write-review-btn"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </button>
                </div>
              </form>
            )}

            <div className="pdp-reviews-grid">
              {visibleReviews.map((review) => (
                <article key={review.id} className="pdp-review-card">
                  <div>
                    <div className="pdp-review-card-top">
                      <StarRating
                        rating={review.rating}
                        showScoreText={false}
                        starSize={22.5}
                      />

                      <button
                        type="button"
                        className="pdp-review-more-btn"
                        aria-label={`More options for ${review.customerName}'s review`}
                      >
                        <svg
                          width="20"
                          height="4"
                          viewBox="0 0 20 4"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <circle cx="2" cy="2" r="2" />
                          <circle cx="10" cy="2" r="2" />
                          <circle cx="18" cy="2" r="2" />
                        </svg>
                      </button>
                    </div>

                    <div className="pdp-review-author-row">
                      <h3 className="pdp-review-author">
                        {review.customerName}
                      </h3>
                      {review.verified && (
                        <span
                          className="verified-badge"
                          title="Verified buyer"
                          aria-label="Verified buyer"
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            aria-hidden="true"
                          >
                            <circle cx="10" cy="10" r="10" fill="#01AB31" />
                            <path
                              d="M6.2 10.2L8.8 12.8L14 7.6"
                              stroke="#FFFFFF"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </div>

                    <p className="pdp-review-comment">{review.comment}</p>
                  </div>

                  <p className="pdp-review-date">{review.postedAt}</p>
                </article>
              ))}
            </div>

            {hasMore && (
              <div className="pdp-load-more-wrap">
                <button
                  type="button"
                  className="pdp-load-more-btn"
                  onClick={() => setDisplayCount((prev) => prev + 4)}
                >
                  Load More Reviews
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === "details" && (
          <div
            className="pdp-details-panel"
            role="tabpanel"
            aria-label="Product Details"
          >
            <h2 className="pdp-details-heading">Product Specifications</h2>
            <ul className="pdp-details-list">
              {detailsList.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "faqs" && (
          <div className="pdp-faqs-panel" role="tabpanel" aria-label="FAQs">
            <h2 className="pdp-details-heading">Frequently Asked Questions</h2>
            {faqs.map((item) => (
              <div key={item.question} className="pdp-faq-item">
                <h3 className="pdp-faq-question">{item.question}</h3>
                <p className="pdp-faq-answer">{item.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
