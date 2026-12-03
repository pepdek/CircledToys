import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export const alt = "Circled Toys: toys from 1986–2006, picked by age. Circle what you want.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Default share image for every page. System font on purpose: no network fetch at build time.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "#ffd60a", color: "#15171c", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", position: "relative", width: 560, height: 220, alignItems: "center", justifyContent: "center", marginBottom: 40, marginLeft: -20 }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: 560, height: 220, border: "14px solid #d42a1e", borderRadius: 280, transform: "rotate(-4deg)" }} />
          <div style={{ fontSize: 110, fontWeight: 900, letterSpacing: -3 }}>circled</div>
        </div>
        <div style={{ fontSize: 68, fontWeight: 900, lineHeight: 1.05 }}>Toys from 1986–2006, picked by age.</div>
        <div style={{ fontSize: 44, fontWeight: 700, marginTop: 24 }}>Circle what you want.</div>
      </div>
    ),
    size,
  );
}
