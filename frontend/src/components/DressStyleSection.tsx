import type { DressStyleDTO } from "@/types/ecommerce";

interface DressStyleSectionProps {
  styles: DressStyleDTO[];
}

export default function DressStyleSection({ styles }: DressStyleSectionProps) {
  return (
    <section
      id="dress-style"
      className="dress-style-section"
      aria-labelledby="dress-style-heading"
    >
      <div className="dress-style-container">
        <h2 id="dress-style-heading" className="section-heading">
          BROWSE BY DRESS STYLE
        </h2>

        <div className="dress-style-grid">
          {styles.map((style) => (
            <a
              key={style.id}
              href={`#new-arrivals`}
              className={`dress-style-card dress-style-card--${style.id}`}
            >
              <span className="dress-style-label">{style.label}</span>
              <img
                src={style.imageUrl}
                alt={`${style.label} dress style`}
                className="dress-style-image"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
