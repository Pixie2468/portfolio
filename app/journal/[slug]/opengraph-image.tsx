import { ImageResponse } from "next/og";
import { getJournalEntryBySlug } from "@/content/journal";
import { siteConfig } from "@/content/site";

export const alt = "Engineering note";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function JournalOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  const title = entry?.title ?? "Engineering Notes";
  const standfirst = entry?.standfirst ?? siteConfig.role;
  const meta = entry
    ? `${entry.category} · ${entry.displayDate} · ${entry.readingTime}`
    : siteConfig.owner;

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
          <span style={{ fontSize: "24px", fontWeight: 700 }}>
            {siteConfig.owner} · Notes
          </span>
          <span style={{ fontSize: "20px", color: "#163B9E", fontWeight: 600 }}>
            {meta}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "50px",
              fontWeight: 700,
              lineHeight: 1.12,
              maxWidth: "1020px",
              color: "#171C19",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: "26px",
              lineHeight: 1.38,
              maxWidth: "980px",
              color: "#525A55",
            }}
          >
            {standfirst}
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
          <span>{siteConfig.role}</span>
          <span style={{ color: "#1A47C4" }}>{siteConfig.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
