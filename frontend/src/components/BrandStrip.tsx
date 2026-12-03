export default function BrandStrip() {
  return (
    <section id="brands" className="brand-strip" aria-label="Featured brands">
      <div className="brand-strip-inner">
        <span className="brand-wordmark" aria-label="Versace">
          <svg
            width="167"
            height="34"
            viewBox="0 0 167 34"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="27"
              fill="#FFFFFF"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="30"
              fontWeight="400"
              letterSpacing="1.5"
            >
              VERSACE
            </text>
          </svg>
        </span>

        <span className="brand-wordmark" aria-label="Zara">
          <svg
            width="92"
            height="38"
            viewBox="0 0 92 38"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="31"
              fill="#FFFFFF"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="34"
              fontWeight="700"
              letterSpacing="-3"
            >
              ZARA
            </text>
          </svg>
        </span>

        <span className="brand-wordmark" aria-label="Gucci">
          <svg
            width="156"
            height="36"
            viewBox="0 0 156 36"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="29"
              fill="#FFFFFF"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="32"
              fontWeight="400"
              letterSpacing="2.5"
            >
              GUCCI
            </text>
          </svg>
        </span>

        <span className="brand-wordmark" aria-label="Prada">
          <svg
            width="194"
            height="34"
            viewBox="0 0 194 34"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="27"
              fill="#FFFFFF"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontSize="31"
              fontWeight="700"
              letterSpacing="3"
            >
              PRADA
            </text>
          </svg>
        </span>

        <span className="brand-wordmark" aria-label="Calvin Klein">
          <svg
            width="208"
            height="34"
            viewBox="0 0 208 34"
            fill="none"
            aria-hidden="true"
          >
            <text
              x="0"
              y="27"
              fill="#FFFFFF"
              fontFamily="'Helvetica Neue', Arial, sans-serif"
              fontSize="30"
              fontWeight="400"
              letterSpacing="-0.5"
            >
              Calvin Klein
            </text>
          </svg>
        </span>
      </div>
    </section>
  );
}
