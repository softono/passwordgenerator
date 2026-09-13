import { ImageResponse } from "next/og";
import { BRAND_COLOR, LockMark } from "./_brand";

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
      <div
        style={{
          width: 128,
          height: 128,
          borderRadius: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: BRAND_COLOR,
          marginBottom: 32,
        }}
      >
        <LockMark size={128} />
      </div>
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
