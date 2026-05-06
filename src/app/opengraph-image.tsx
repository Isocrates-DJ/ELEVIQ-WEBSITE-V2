/* eslint-disable @next/next/no-img-element */
import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/seo/site";

export const runtime = "edge";
export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(circle at 25% 0%, rgba(232, 163, 61, 0.18) 0%, rgba(10, 10, 11, 0) 55%), linear-gradient(180deg, #0A0A0B 0%, #111114 100%)",
          color: "#FAFAFA",
          fontFamily: "Inter, system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Decorative grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            display: "flex",
          }}
        />

        {/* Top: brand mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            position: "relative",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background:
                "linear-gradient(135deg, #F4B557 0%, #E8A33D 60%, #B97B1F 100%)",
              boxShadow: "0 12px 40px rgba(232, 163, 61, 0.35)",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: -0.4,
              color: "#FAFAFA",
            }}
          >
            {SITE_NAME}
          </div>
        </div>

        {/* Bottom: headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            position: "relative",
          }}
        >
          <div
            style={{
              fontSize: 88,
              fontWeight: 600,
              letterSpacing: -2.5,
              lineHeight: 1.02,
              maxWidth: 1000,
              color: "#FAFAFA",
            }}
          >
            {SITE_TAGLINE}
          </div>
          <div
            style={{
              fontSize: 30,
              opacity: 0.65,
              maxWidth: 900,
              lineHeight: 1.3,
              color: "#FAFAFA",
            }}
          >
            The only AI workspace that remembers your business.
          </div>

          {/* Eyebrow rule */}
          <div
            style={{
              marginTop: 8,
              fontSize: 18,
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#E8A33D",
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div style={{ width: 36, height: 1, background: "#E8A33D", display: "flex" }} />
            elvq.net
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
