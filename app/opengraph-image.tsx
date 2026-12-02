import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#E1DFDD",
          color: "#090909",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 22,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#524E4A",
          }}
        >
          <span>{PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 74,
              fontWeight: 600,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textTransform: "uppercase",
            }}
          >
            <span>FULL-STACK</span>
            <span>SOFTWARE ENGINEER.</span>
          </div>
          <div style={{ fontSize: 24, color: "#282725", maxWidth: 880 }}>
            {PROFILE.stackSummary}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #A9A5A0",
            paddingTop: 24,
            fontSize: 20,
            color: "#524E4A",
          }}
        >
          <span>vishankmishra.com</span>
          <span>{PROFILE.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
