import { ImageResponse } from "next/og";

export const runtime = "edge";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 64,
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          borderRadius: 16,
          border: "1px solid rgba(255,255,255,.12)",
          boxShadow: "0 18px 60px rgba(0,0,0,.55)",
        }}
      >
        <div
          style={{
            width: 28,
            height: 28,
            borderRadius: 999,
            background: "linear-gradient(135deg, #22D3EE, #8B5CF6)",
          }}
        />
      </div>
    ),
    { width: 64, height: 64 }
  );
}

