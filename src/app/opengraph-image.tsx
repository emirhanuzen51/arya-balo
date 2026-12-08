import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Arya Balo ve Kongre Merkezi — Bursa";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, background: "linear-gradient(135deg,#1a2340,#283463)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, color: "#fbf8f3", fontFamily: "serif" }}>
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 10, color: "#e8d8bb" }}>ARYA · BALO & KONGRE</div>
        <div style={{ display: "flex", fontSize: 110, lineHeight: 1 }}>Işıltının</div>
        <div style={{ display: "flex", fontSize: 110, lineHeight: 1, fontStyle: "italic", color: "#e8d8bb" }}>en zarif hali.</div>
        <div style={{ display: "flex", fontSize: 28, opacity: 0.75, marginTop: 10 }}>Düğün · Gala · Kongre · Lansman — Nilüfer, Bursa</div>
      </div>
    ),
    size
  );
}
