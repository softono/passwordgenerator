import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#0a0a0f",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 96, marginBottom: 24, display: "flex" }}>🔐</div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 700,
          marginBottom: 20,
          display: "flex",
        }}
      >
        Password Generator
      </div>
      <div
        style={{
          fontSize: 30,
          color: "#a5a5b5",
          display: "flex",
        }}
      >
        Strong, secure passwords — generated in your browser
      </div>
    </div>,
    { ...size },
  );
}
