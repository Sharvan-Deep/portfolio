import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.identity.name} — Full-Stack Developer & AI Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          backgroundColor: "#060607",
          color: "#f5f3f0",
          padding: "72px",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,46,76,0.28)",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(255,46,76,0.25), transparent 45%), radial-gradient(circle at 10% 90%, rgba(185,28,28,0.2), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                border: "1px solid rgba(255,46,76,0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              SBK
            </div>
            <span style={{ fontSize: "18px", color: "#a8a4a0", letterSpacing: "0.08em" }}>
              PORTFOLIO · 2026
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255,46,76,0.55)",
              backgroundColor: "rgba(255,46,76,0.12)",
              color: "#ff5c74",
              fontSize: "15px",
              letterSpacing: "0.06em",
            }}
          >
            JPMC CODE FOR GOOD ’26 FINALIST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "24px", color: "#ff2e4c", letterSpacing: "0.04em" }}>
            {portfolio.identity.name}
          </div>
          <div style={{ fontSize: "62px", fontWeight: 700, lineHeight: 1.06, letterSpacing: "-0.03em" }}>
            Engineering intelligent products, from backend systems to AI experiences.
          </div>
          <div style={{ fontSize: "24px", color: "#a8a4a0", lineHeight: 1.4 }}>
            Full-Stack Developer · AI Engineer · KL University (CSE ’28, CGPA 9.5/10)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#8a8480",
          }}
        >
          <span>MERN · Spring Boot · Django REST · FastAPI · RAG · Tool-Calling Agents</span>
          <span>{portfolio.contact.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
