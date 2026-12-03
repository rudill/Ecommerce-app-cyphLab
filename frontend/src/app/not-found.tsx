import Link from "next/link";

export default function NotFound() {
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
        Page or Product Not Found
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
        The page or garment you are looking for is unavailable or may have been moved.
      </p>
      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link
          href="/"
          style={{
            backgroundColor: "#000000",
            color: "#FFFFFF",
            borderRadius: "62px",
            padding: "14px 32px",
            fontSize: "15px",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          Back to Home
        </Link>
        <Link
          href="/category/casual"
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
          Browse Catalog
        </Link>
      </div>
    </main>
  );
}
