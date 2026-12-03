interface StarRatingProps {
  rating: number;
  showScoreText?: boolean;
  starSize?: number;
}

export default function StarRating({
  rating,
  showScoreText = true,
  starSize = 18.5,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;

  return (
    <div
      className={showScoreText ? "product-rating-row" : "testimonial-stars"}
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
    >
      <div className="stars-row">
        {Array.from({ length: fullStars }).map((_, idx) => (
          <svg
            key={`full-${idx}`}
            width={starSize}
            height={starSize}
            viewBox="0 0 24 24"
            fill="#FFC633"
            aria-hidden="true"
          >
            <path d="M12 1.5L15.09 8.26L22.5 9.27L17.1 14.44L18.49 21.8L12 18.27L5.51 21.8L6.9 14.44L1.5 9.27L8.91 8.26L12 1.5Z" />
          </svg>
        ))}

        {hasHalfStar && (
          <svg
            width={starSize * 0.52}
            height={starSize}
            viewBox="0 0 12 24"
            fill="#FFC633"
            aria-hidden="true"
          >
            <path d="M12 1.5L8.91 8.26L1.5 9.27L6.9 14.44L5.51 21.8L12 18.27V1.5Z" />
          </svg>
        )}
      </div>

      {showScoreText && (
        <span className="rating-text">
          {rating.toFixed(1)}
          <span>/5</span>
        </span>
      )}
    </div>
  );
}
