import { ImageResponse } from "next/og";

export const alt = "Arun Kumar Singh — Full Stack Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const badges = [
  "React / Next.js",
  "TypeScript",
  "Node.js / NestJS",
  "AWS / Cloud",
  "PostgreSQL / MongoDB",
  "AI / LLMs",
];

export default function OpenGraphImage() {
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
          background:
            "linear-gradient(135deg, #FCF8F2 0%, #FAF1E4 55%, #F5E6D3 100%)",
          color: "#2D1E14",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "24px",
              fontWeight: 800,
              color: "#2D1E14",
            }}
          >
            <span style={{ color: "#A4632D" }}>&lt;/&gt;</span>
            <span>ARUN.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              background: "rgba(255, 253, 249, 0.9)",
              border: "1px solid rgba(164, 110, 62, 0.25)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#4A3526",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#10B981",
              }}
            />
            <span>Software Engineer @ DAZN</span>
          </div>
        </div>

        {/* Center copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#2D1E14",
            }}
          >
            Arun Kumar Singh
          </div>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#A4632D",
              textTransform: "uppercase",
            }}
          >
            Full Stack Engineer · System Design · GenAI
          </div>
          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              lineHeight: 1.35,
              color: "#5C4636",
              maxWidth: "960px",
            }}
          >
            Building scalable, reliable, and AI-powered products with 5+ years
            of experience.
          </div>
        </div>

        {/* Bottom badges */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            alignItems: "center",
          }}
        >
          {badges.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: "12px",
                background: "rgba(255, 253, 249, 0.92)",
                border: "1px solid rgba(164, 110, 62, 0.25)",
                fontSize: "18px",
                fontWeight: 700,
                color: "#3D2A1C",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
