import { ImageResponse } from "next/og";

export const runtime = "edge";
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
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          color: "#fff",
          position: "relative",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: -120,
            background:
              "radial-gradient(circle at 30% 35%, rgba(34,211,238,.20), transparent 45%), radial-gradient(circle at 70% 55%, rgba(139,92,246,.20), transparent 46%), radial-gradient(circle at 55% 30%, rgba(59,130,246,.18), transparent 45%)",
            filter: "blur(18px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 80,
            borderRadius: 48,
            border: "1px solid rgba(255,255,255,.10)",
            background: "rgba(16,16,16,.70)",
            boxShadow: "0 40px 120px rgba(0,0,0,.55)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            padding: "0 120px",
            maxWidth: 1100,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 18,
              letterSpacing: 2,
              opacity: 0.92,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "linear-gradient(135deg, #22D3EE, #8B5CF6)",
              }}
            />
            VELTRIX AI
          </div>
          <div style={{ fontSize: 72, lineHeight: 1.02, fontWeight: 700 }}>
            Run Smarter.
            <br />
            Scale Faster.
            <br />
            Operate Better.
          </div>
          <div style={{ fontSize: 24, color: "#9CA3AF", lineHeight: 1.35 }}>
            AI business operating platform for automation, growth analytics, and
            operational clarity.
          </div>
        </div>
      </div>
    ),
    size
  );
}

