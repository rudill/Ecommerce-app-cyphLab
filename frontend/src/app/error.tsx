"use client";

import Link from "next/link";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  return (
    <main
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        textAlign: "center",
        backgroundColor: "#FFFFFF",
        color: "#000000",
      }}
    >
      <h1
        style={{
          fontFamily: "'Integral CF', sans-serif",
          fontSize: "28px",
          fontWeight: 700,
          marginBottom: "12px",
        }}
      >
        Unable to connect to the SHOP.CO backend API
      </h1>
      <p
        style={{
          fontSize: "16px",
          color: "rgba(0, 0, 0, 0.6)",
          maxWidth: "520px",
          marginBottom: "28px",
          lineHeight: 1.5,
        }}
      >
        {error.message ||
          "Please ensure the Spring Boot API and PostgreSQL database are running, then try again."}
      </p>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            backgroundColor: "#000000",
            color: "#FFFFFF",
            border: "none",
            borderRadius: "62px",
            padding: "14px 32px",
            fontSize: "15px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try Again
        </button>
        <Link
          href="/"
          style={{
            backgroundColor: "#F0F0F0",
            color: "#000000",
            borderRadius: "62px",
            padding: "14px 32px",
            fontSize: "15px",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
