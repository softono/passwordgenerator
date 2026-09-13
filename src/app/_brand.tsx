// Shared padlock mark for the generated favicon, apple touch icon, and
// Open Graph image. Built from plain divs (no <svg>) since that's the
// subset the ImageResponse renderer is guaranteed to support.
export const BRAND_COLOR = "#4f46e5";

export function LockMark({ size }: { size: number }) {
  const shackleW = size * 0.44;
  const shackleH = size * 0.375;
  const shackleBorder = size * 0.094;
  const bodyW = size * 0.63;
  const bodyH = size * 0.44;
  const bodyRadius = size * 0.09;
  const keyholeR = size * 0.1;
  const keyholeStemW = size * 0.05;
  const keyholeStemH = size * 0.09;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: shackleW,
          height: shackleH,
          border: `${shackleBorder}px solid #ffffff`,
          borderBottom: "none",
          borderRadius: `${shackleW}px ${shackleW}px 0 0`,
          boxSizing: "border-box",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: bodyW,
          height: bodyH,
          background: "#ffffff",
          borderRadius: bodyRadius,
          marginTop: -size * 0.06,
        }}
      >
        <div
          style={{
            width: keyholeR,
            height: keyholeR,
            borderRadius: keyholeR,
            background: BRAND_COLOR,
            display: "flex",
          }}
        />
        <div
          style={{
            width: keyholeStemW,
            height: keyholeStemH,
            borderRadius: keyholeStemW,
            background: BRAND_COLOR,
            marginTop: -size * 0.02,
            display: "flex",
          }}
        />
      </div>
    </div>
  );
}
