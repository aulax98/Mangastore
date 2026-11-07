import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#0A0A0A",
          border: "3px solid #F5F0E8",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          fontWeight: 900,
          fontSize: 18,
          color: "#FF2D2D",
          letterSpacing: "-1px",
        }}
      >
        M
      </div>
    ),
    { ...size }
  );
}
