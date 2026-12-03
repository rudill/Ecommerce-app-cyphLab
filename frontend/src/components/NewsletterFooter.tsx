"use client";

import { FormEvent, useState } from "react";
import { subscribeNewsletter } from "@/lib/api";

const FOOTER_COLUMNS = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

export default function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);
    setIsError(false);

    const result = await subscribeNewsletter({ email });
    setStatusMessage(result.message);
    setIsError(!result.subscribed);
    if (result.subscribed) {
      setEmail("");
    }
    setSubmitting(false);
  };

  return (
    <footer className="footer-wrapper">
      <div id="newsletter" className="newsletter-banner-wrap">
        <div className="newsletter-banner">
          <h2 className="newsletter-title">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>

          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <div className="newsletter-input-wrap">
              <svg
                className="newsletter-mail-icon"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="5"
                  width="18"
                  height="14"
                  rx="2.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M4.5 7L12 12.75L19.5 7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your email address"
                aria-label="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="newsletter-submit-btn"
              disabled={submitting}
            >
              {submitting ? "Subscribing..." : "Subscribe to Newsletter"}
            </button>

            {statusMessage && (
              <p
                className={`newsletter-status ${
                  isError ? "newsletter-status--error" : ""
                }`}
                role="status"
              >
                {statusMessage}
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="footer-main">
        <div className="footer-brand-col">
          <a href="#" className="footer-logo">
            SHOP.CO
          </a>
          <p className="footer-tagline">
            We have clothes that suits your style and which you&rsquo;re proud
            to wear. From women to men.
          </p>

          <div className="footer-socials" aria-label="Social media links">
            <a
              href="#newsletter"
              className="social-circle"
              aria-label="Twitter"
            >
              <svg
                width="13"
                height="11"
                viewBox="0 0 13 11"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.5 1.3a5.1 5.1 0 0 1-1.47.4A2.56 2.56 0 0 0 12.16.29a5.13 5.13 0 0 1-1.62.62 2.56 2.56 0 0 0-4.36 2.33A7.27 7.27 0 0 1 .9.57a2.56 2.56 0 0 0 .79 3.41 2.55 2.55 0 0 1-1.16-.32v.03a2.56 2.56 0 0 0 2.05 2.51 2.57 2.57 0 0 1-1.15.04 2.56 2.56 0 0 0 2.39 1.78A5.13 5.13 0 0 1 .64 9.1 5.2 5.2 0 0 1 0 9.07a7.24 7.24 0 0 0 3.92 1.15c4.71 0 7.28-3.9 7.28-7.28l-.01-.33A5.2 5.2 0 0 0 12.5 1.3Z" />
              </svg>
            </a>

            <a
              href="#newsletter"
              className="social-circle social-circle--filled"
              aria-label="Facebook"
            >
              <svg
                width="8"
                height="13"
                viewBox="0 0 8 13"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5.2 13V7.07h2l.3-2.32H5.2V3.27c0-.67.19-1.13 1.15-1.13h1.22V.08C7.36.05 6.64 0 5.8 0 4.04 0 2.84 1.07 2.84 3.04v1.71H.84v2.32h2V13h2.36Z" />
              </svg>
            </a>

            <a
              href="#newsletter"
              className="social-circle"
              aria-label="Instagram"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <rect x="1" y="1" width="12" height="12" rx="3.5" />
                <circle cx="7" cy="7" r="2.8" />
                <circle cx="10.4" cy="3.6" r="0.7" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a
              href="#newsletter"
              className="social-circle"
              aria-label="GitHub"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M8 1a7 7 0 0 0-2.21 13.64c.35.06.48-.15.48-.34v-1.2c-1.95.42-2.36-.94-2.36-.94-.32-.81-.78-1.03-.78-1.03-.64-.44.05-.43.05-.43.7.05 1.08.73 1.08.73.63 1.07 1.64.76 2.04.58.06-.45.25-.76.45-.94-1.56-.18-3.2-.78-3.2-3.47 0-.77.27-1.4.72-1.89-.07-.18-.31-.9.07-1.87 0 0 .59-.19 1.93.72a6.7 6.7 0 0 1 3.52 0c1.34-.91 1.93-.72 1.93-.72.38.97.14 1.69.07 1.87.45.49.72 1.12.72 1.89 0 2.7-1.64 3.29-3.21 3.47.25.22.48.65.48 1.31v1.94c0 .19.13.41.48.34A7 7 0 0 0 8 1Z"
                />
              </svg>
            </a>
          </div>
        </div>

        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <h3 className="footer-col-title">{col.title}</h3>
            <ul className="footer-link-list">
              {col.links.map((label) => (
                <li key={label}>
                  <a href="#newsletter" className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <hr className="footer-divider" />

      <div className="footer-bottom">
        <p className="footer-copyright">
          Shop.co © 2000-2023, All Rights Reserved
        </p>

        <div className="payment-badges" aria-label="Accepted payment methods">
          <span className="payment-badge" aria-label="Visa">
            <svg width="34" height="12" viewBox="0 0 34 12" fill="none">
              <text
                x="1"
                y="10"
                fill="#1434CB"
                fontFamily="Arial, sans-serif"
                fontWeight="800"
                fontSize="10.5"
                fontStyle="italic"
              >
                VISA
              </text>
            </svg>
          </span>

          <span className="payment-badge" aria-label="Mastercard">
            <svg width="26" height="16" viewBox="0 0 26 16" fill="none">
              <circle cx="9.5" cy="8" r="6.5" fill="#EB001B" />
              <circle cx="16.5" cy="8" r="6.5" fill="#F79E1B" fillOpacity="0.9" />
            </svg>
          </span>

          <span className="payment-badge" aria-label="PayPal">
            <svg width="36" height="12" viewBox="0 0 36 12" fill="none">
              <text
                x="1"
                y="9.5"
                fill="#003087"
                fontFamily="Arial, sans-serif"
                fontWeight="800"
                fontSize="8.5"
                fontStyle="italic"
              >
                Pay
              </text>
              <text
                x="17"
                y="9.5"
                fill="#0079C1"
                fontFamily="Arial, sans-serif"
                fontWeight="800"
                fontSize="8.5"
                fontStyle="italic"
              >
                Pal
              </text>
            </svg>
          </span>

          <span className="payment-badge" aria-label="Apple Pay">
            <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
              <text
                x="4"
                y="10.5"
                fill="#000008"
                fontFamily="-apple-system, Arial, sans-serif"
                fontWeight="700"
                fontSize="9"
              >
                 Pay
              </text>
            </svg>
          </span>

          <span className="payment-badge" aria-label="Google Pay">
            <svg width="34" height="14" viewBox="0 0 34 14" fill="none">
              <text
                x="3"
                y="10.5"
                fill="#4285F4"
                fontFamily="Arial, sans-serif"
                fontWeight="700"
                fontSize="9"
              >
                G
              </text>
              <text
                x="11"
                y="10.5"
                fill="#3C4043"
                fontFamily="Arial, sans-serif"
                fontWeight="600"
                fontSize="9"
              >
                Pay
              </text>
            </svg>
          </span>
        </div>
      </div>
    </footer>
  );
}
