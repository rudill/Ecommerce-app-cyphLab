import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <div className="pdp-breadcrumbs-wrap">
      <nav className="pdp-breadcrumbs" aria-label="Breadcrumb">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.label} className="pdp-breadcrumb-item">
              {item.href && !isLast ? (
                <Link href={item.href} className="pdp-breadcrumb-link">
                  {item.label}
                </Link>
              ) : (
                <span className="pdp-breadcrumb-current">{item.label}</span>
              )}

              {!isLast && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M6 4L10 8L6 12"
                    stroke="rgba(0, 0, 0, 0.6)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          );
        })}
      </nav>
    </div>
  );
}
