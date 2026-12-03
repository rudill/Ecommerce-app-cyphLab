export default function HeroSection() {
  return (
    <section className="hero-section" aria-label="Hero">
      <div className="hero-inner">
        <div className="hero-content">
          <h1 className="hero-title">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>
          <p className="hero-subtitle">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <a href="#new-arrivals" className="hero-cta">
            Shop Now
          </a>

          <div className="hero-stats">
            <div className="hero-stat-item">
              <span className="hero-stat-value">200+</span>
              <span className="hero-stat-label">International Brands</span>
            </div>

            <div className="hero-stat-divider" aria-hidden="true" />

            <div className="hero-stat-item">
              <span className="hero-stat-value">2,000+</span>
              <span className="hero-stat-label">High-Quality Products</span>
            </div>

            <div className="hero-stat-divider" aria-hidden="true" />

            <div className="hero-stat-item">
              <span className="hero-stat-value">30,000+</span>
              <span className="hero-stat-label">Happy Customers</span>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <svg
            className="hero-star hero-star--small"
            viewBox="0 0 56 56"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 0C28 15.464 40.536 28 56 28C40.536 28 28 40.536 28 56C28 40.536 15.464 28 0 28C15.464 28 28 15.464 28 0Z"
              fill="#000000"
            />
          </svg>

          <svg
            className="hero-star hero-star--large"
            viewBox="0 0 104 104"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M52 0C52 28.7188 75.2812 52 104 52C75.2812 52 52 75.2812 52 104C52 75.2812 28.7188 52 0 52C28.7188 52 52 28.7188 52 0Z"
              fill="#000000"
            />
          </svg>

          <img
            src="/images/hero-couple.png"
            alt="Fashionable couple wearing denim jackets and hoodies"
            className="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
