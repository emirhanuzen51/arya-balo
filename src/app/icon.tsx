import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: 64, height: 64, borderRadius: 32, background: "#1a2340", display: "flex", alignItems: "center", justifyContent: "center", border: "3px solid #a47b2e" }}>
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M20 9 L28 30 M20 9 L12 30 M15 23 H25" stroke="#e8d8bb" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size
  );
}
