import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Adarsh Raj — Full Stack Developer & AI Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "linear-gradient(135deg, #070b16 0%, #0f172a 55%, #0c1428 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "54px",
                height: "54px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                color: "#ffffff",
              }}
            >
              AR
            </div>
            <div style={{ display: "flex", fontSize: "26px", fontWeight: 800, color: "#ffffff" }}>
              Adarsh<span style={{ color: "#22d3ee" }}>.</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#34d399",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Open to Full-Time Roles
          </div>
        </div>

        {/* Center Hero */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", fontSize: "74px", fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            <span>Adarsh </span>
            <span style={{ color: "#22d3ee", marginLeft: "18px" }}>Raj</span>
          </div>
          <div style={{ display: "flex", fontSize: "34px", fontWeight: 600, color: "#94a3b8" }}>
            Full Stack Developer &amp; AI Product Builder
          </div>
          <div style={{ display: "flex", gap: "14px", marginTop: "8px", flexWrap: "wrap" }}>
            {["React & Next.js", "Node.js & Express", "AWS DynamoDB / Lambda", "Python & AI/ML"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    padding: "10px 18px",
                    borderRadius: "12px",
                    background: "rgba(30, 41, 59, 0.85)",
                    border: "1px solid rgba(56, 189, 248, 0.25)",
                    color: "#e2e8f0",
                    fontSize: "18px",
                    fontWeight: 600,
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span style={{ color: "#22d3ee", fontWeight: 700 }}>12+ Projects Shipped</span>
            <span style={{ color: "#a5b4fc", fontWeight: 700 }}>2 SWE Internships</span>
            <span style={{ color: "#34d399", fontWeight: 700 }}>MCA &apos;25 · PCU Pune</span>
          </div>
          <div style={{ display: "flex", color: "#64748b" }}>github.com/adarshraj26</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
