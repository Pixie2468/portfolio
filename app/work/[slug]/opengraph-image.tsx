import { ImageResponse } from "next/og";
import { getProjectBySlug } from "@/content/projects";
import { siteConfig } from "@/content/site";

export const alt = "Project write-up";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.title ?? siteConfig.owner;
  const tagline = project?.tagline ?? siteConfig.role;
  const category = project?.category ?? "Engineering Project";
  const accentColor = project?.confidential ? "#B83518" : "#1A47C4";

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
          borderTop: `10px solid ${accentColor}`,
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
          <span style={{ fontSize: "24px", fontWeight: 700 }}>
            {siteConfig.owner}
          </span>
          <span style={{ fontSize: "20px", color: accentColor, fontWeight: 600 }}>
            {category}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.06,
              color: "#171C19",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.35,
              maxWidth: "980px",
              color: "#525A55",
            }}
          >
            {tagline}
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
          <span>{project?.focusTags.slice(0, 4).join(" · ") ?? "Software & AI/ML"}</span>
          <span style={{ color: accentColor }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
