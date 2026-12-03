"use client";

import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return null;
  }

  return (
    <div className="announcement-bar" role="region" aria-label="Promotions">
      <p className="announcement-text">
        Sign up and get 20% off to your first order.
        <a href="#newsletter" className="announcement-link">
          Sign Up Now
        </a>
      </p>
      <button
        type="button"
        className="announcement-close"
        aria-label="Dismiss announcement"
        onClick={() => setVisible(false)}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M1 1L13 13M13 1L1 13"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
