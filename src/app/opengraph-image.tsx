import { ImageResponse } from "next/og";

export const alt = "Lotus Digital Technology: Engineering Digital Experiences. Enabling Business Growth.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(120deg, #0B1430 0%, #101A3A 55%, #3a1a78 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, letterSpacing: 6, color: "#12BFE0" }}>
          <div style={{ width: 16, height: 16, background: "linear-gradient(90deg,#1769E0,#8429D8)" }} />
          LOTUS DIGITAL TECHNOLOGY
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>
          <span>Technology That Moves</span>
          <span>Businesses Forward.</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "rgba(255,255,255,0.72)" }}>
          Software · AI &amp; Automation · Digital Marketing · Consulting · Products
        </div>
      </div>
    ),
    size,
  );
}
