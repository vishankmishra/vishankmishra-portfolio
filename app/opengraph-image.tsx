import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const runtime = "nodejs";
export const alt = `${PROFILE.name} — ${PROFILE.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [fontData, portraitBuffer] = await Promise.all([
    readFile(
      path.join(
        process.cwd(),
        "app/fonts/pp-neue-montreal/PPNeueMontreal-Medium.ttf"
      )
    ),
    readFile(
      path.join(
        process.cwd(),
        "public/assets/portrait/PORTRAIT_HEADSHOT_STUDIO_2026-12.png"
      )
    ),
  ]);

  const portraitSrc = `data:image/png;base64,${portraitBuffer.toString("base64")}`;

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
          padding: "46px 56px",
          fontFamily: '"PP Neue Montreal"',
        }}
      >
        {/* Top Row: Display Headline + Subtle Domain Meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 78,
              fontWeight: 500,
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              color: "#090909",
            }}
          >
            <span>FULL-STACK</span>
            <span>ENGINEER.</span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              fontSize: 15,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#524E4A",
              paddingTop: 6,
            }}
          >
            <span>WWW.VISHANKMISHRA.COM</span>
            <span style={{ marginTop: 4 }}>{PROFILE.location}</span>
          </div>
        </div>

        {/* Middle: Editorial Portrait Aperture */}
        <div
          style={{
            display: "flex",
            position: "relative",
            width: 350,
            height: 242,
            overflow: "hidden",
            backgroundColor: "#8E827B",
          }}
        >
          <img
            src={portraitSrc}
            alt={PROFILE.portrait.alt}
            width={350}
            height={467}
            style={{
              position: "absolute",
              top: -36,
              left: 0,
              width: 350,
              height: 467,
            }}
          />
        </div>

        {/* Bottom Row: Downward Arrow + Concise Positioning + Right-Aligned Name */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 18,
              maxWidth: 520,
            }}
          >
            <svg
              width="34"
              height="34"
              viewBox="0 0 44 44"
              fill="none"
              style={{ flexShrink: 0, marginBottom: 2 }}
            >
              <path
                d="M22 4v34M9 26l13 13 13-13"
                stroke="#090909"
                strokeWidth="2.8"
              />
            </svg>
            <div
              style={{
                display: "flex",
                fontSize: 18,
                lineHeight: 1.24,
                letterSpacing: "0.01em",
                color: "#282725",
              }}
            >
              {PROFILE.subheadline}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              fontSize: 64,
              fontWeight: 500,
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              textTransform: "uppercase",
              color: "#090909",
            }}
          >
            <span>VISHANK</span>
            <span>MISHRA</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "PP Neue Montreal",
          data: fontData,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
