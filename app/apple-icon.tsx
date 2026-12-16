import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F7F4EC",
          border: "8px solid #DCD5C7",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          fontSize: "76px",
          fontWeight: 700,
          color: "#171C19",
        }}
      >
        DA
      </div>
    ),
    {
      ...size,
    },
  );
}
