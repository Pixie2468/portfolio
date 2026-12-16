import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const alt = `${siteConfig.owner} — ${siteConfig.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F7F4EC",
          color: "#171C19",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          borderTop: "10px solid #1A47C4",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #DCD5C7",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "9999px",
                backgroundColor: "#1A47C4",
              }}
            />
            <span style={{ fontSize: "26px", fontWeight: 700 }}>
              {siteConfig.owner}
            </span>
          </div>
          <span style={{ fontSize: "20px", color: "#163B9E" }}>
            {siteConfig.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "24px", color: "#1A47C4", fontWeight: 600 }}>
            {siteConfig.role}
          </div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: "980px",
              color: "#171C19",
            }}
          >
            {siteConfig.hero.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DCD5C7",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#525A55",
          }}
        >
          <span>RAGOps · CCTV (NDA) · DearAI Backend · ML_Utils · AP Labz</span>
          <span style={{ color: "#B83518" }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
