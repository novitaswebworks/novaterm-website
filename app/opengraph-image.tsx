import { SITE, VERSION } from "@/lib/site"
import { LOGO_DATA_URL } from "@/lib/logo-base64"
import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const alt = `${SITE.name} - ${SITE.tagline}`

const PHOSPHOR = "#5cf08f"
const MUTED = "#9a9890"

export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 72px",
        background: "#0c0c0b",
        // hairline column guides, as on the site
        backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "264px 100%",
        color: "#f3f2ee",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={LOGO_DATA_URL} width={52} height={52} alt="" style={{ borderRadius: 12 }} />
          <span style={{ display: "flex", fontSize: 32, fontWeight: 600, letterSpacing: -0.5 }}>{SITE.name}</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 16px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.16)",
            fontFamily: "monospace",
            fontSize: 16,
            letterSpacing: 2,
            color: MUTED,
          }}
        >
          <div style={{ display: "flex", width: 8, height: 8, borderRadius: 999, background: PHOSPHOR }} />
          {`V${VERSION} · APACHE-2.0`}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 600, letterSpacing: -4, lineHeight: 0.95 }}>
          A workspace you actually
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 96,
            fontStyle: "italic",
            fontFamily: "Georgia, serif",
            letterSpacing: -2,
            lineHeight: 1.05,
            color: PHOSPHOR,
          }}
        >
          want to live in.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          paddingTop: 22,
          fontFamily: "monospace",
          fontSize: 18,
          letterSpacing: 2,
          color: MUTED,
        }}
      >
        <span style={{ display: "flex" }}>TERMINAL · EDITOR · AI COMPOSER</span>
        <span style={{ display: "flex", color: "#f3f2ee" }}>{SITE.domain}</span>
      </div>
    </div>,
    { ...size }
  )
}
