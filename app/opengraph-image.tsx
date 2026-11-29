import { ImageResponse } from "next/og";

export const alt = "Moguloju Sai, Forward Deployed and Full Stack AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#f83d0a",
          color: "#fffbf3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase" }}>
          Forward Deployed · Full Stack AI Engineer
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, lineHeight: 1 }}>Moguloju Sai</div>
          <div style={{ marginTop: 28, fontSize: 38, maxWidth: 980, lineHeight: 1.3 }}>
            I deploy AI into real customer operations: voice AI, agents, RAG, and CRM and WhatsApp integrations.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#141413" }}>mogulojusai.vercel.app</div>
      </div>
    ),
    size,
  );
}
