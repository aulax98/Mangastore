import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "MangaStore — L'univers manga sans compromis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#0A0A0A",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Bloc diagonal rouge */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "460px",
            height: "100%",
            backgroundColor: "#FF2D2D",
            transform: "skewX(-8deg) translateX(60px)",
          }}
        />

        {/* Contenu */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "60px 80px",
            gap: "20px",
          }}
        >
          {/* Label */}
          <div
            style={{
              fontFamily: "monospace",
              fontSize: "18px",
              color: "#888880",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            ARCANE CONCEPT DEV — DEMO
          </div>

          {/* Titre */}
          <div
            style={{
              fontFamily: "sans-serif",
              fontWeight: 900,
              fontSize: "110px",
              color: "#F5F0E8",
              lineHeight: 0.85,
              textTransform: "uppercase",
              letterSpacing: "-2px",
            }}
          >
            MANGA
            <span style={{ color: "#FF2D2D" }}>STORE</span>
          </div>

          {/* Baseline */}
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "28px",
              color: "#888880",
              maxWidth: "580px",
              marginTop: "12px",
            }}
          >
            L&apos;univers manga sans compromis
          </div>

          {/* Badge */}
          <div
            style={{
              marginTop: "24px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                backgroundColor: "#FFE500",
                color: "#0A0A0A",
                fontFamily: "monospace",
                fontWeight: 700,
                fontSize: "16px",
                padding: "6px 16px",
                letterSpacing: "0.1em",
              }}
            >
              LIVRAISON OFFERTE DÈS CHF 35.–
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
