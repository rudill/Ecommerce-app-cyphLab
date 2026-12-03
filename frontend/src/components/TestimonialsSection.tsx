"use client";

import { useState } from "react";
import StarRating from "@/components/StarRating";
import type { ReviewDTO } from "@/types/ecommerce";

interface TestimonialsSectionProps {
  reviews: ReviewDTO[];
}

export default function TestimonialsSection({
  reviews,
}: TestimonialsSectionProps) {
  const [startIndex, setStartIndex] = useState(0);

  if (reviews.length === 0) {
    return null;
  }

  const total = reviews.length;
  const getReviewAt = (offset: number) =>
    reviews[((startIndex + offset) % total + total) % total];

  // Show 5 cards in the track: [left blurred peek, 3 sharp center cards, right blurred peek]
  const visibleWindow = [
    { review: getReviewAt(-1), blurred: true, keyPos: "left-peek" },
    { review: getReviewAt(0), blurred: false, keyPos: "center-0" },
    { review: getReviewAt(1), blurred: false, keyPos: "center-1" },
    { review: getReviewAt(2), blurred: false, keyPos: "center-2" },
    { review: getReviewAt(3), blurred: true, keyPos: "right-peek" },
  ];

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="testimonials-header">
        <h2 id="testimonials-heading" className="testimonials-heading">
          OUR HAPPY CUSTOMERS
        </h2>

        <div className="testimonials-arrows">
          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Previous customer reviews"
            onClick={handlePrev}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M19 12H5M5 12L11 6M5 12L11 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Next customer reviews"
            onClick={handleNext}
          >
            <svg
              width="24"
              height="24"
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
        </div>
      </div>

      <div className="testimonials-viewport">
        <div className="testimonials-track">
          {visibleWindow.map(({ review, blurred, keyPos }) => (
            <article
              key={`${keyPos}-${review.id}`}
              className={`testimonial-card ${
                blurred ? "testimonial-card--blurred" : ""
              }`}
              aria-hidden={blurred}
            >
              <StarRating
                rating={review.rating}
                showScoreText={false}
                starSize={22.5}
              />

              <div className="testimonial-author-row">
                <h3 className="testimonial-author">{review.customerName}</h3>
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

              <p className="testimonial-quote">{review.comment}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
