
"use client";

/**
 * Last-resort error page, used only when the root layout itself fails.
 * It replaces the whole page, so it uses inline styles instead of the
 * site's CSS files.
 */
export default function GlobalError({ reset }) {
  return (
    <html lang="en-IN">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
          fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
          color: "#e7f2ec",
          background: "#0e1f17",
          textAlign: "center",
        }}
      >
        <main>
          <h1 style={{ margin: "0 0 12px", fontSize: "28px", color: "#ffffff" }}>
            The website is having a problem
          </h1>
          <p style={{ margin: "0 0 24px", color: "#9fb8ab" }}>
            Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              padding: "12px 28px",
              fontSize: "16px",
              fontWeight: 600,
              color: "#0e1f17",
              background: "#84b424",
              border: 0,
              borderRadius: "999px",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}