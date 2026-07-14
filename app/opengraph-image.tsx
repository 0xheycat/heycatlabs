import { ImageResponse } from "next/og";

export const alt = "0xheycat — Developer & Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px", background: "#090909", color: "#f4f4ef", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
        <span>0xheycat</span><span style={{ color: "#a0a097" }}>developer / builder</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 76, lineHeight: 1.02, letterSpacing: "-4px", maxWidth: 980 }}>Tools for agents, developers, and the open web.</div>
        <div style={{ fontSize: 28, color: "#a0a097" }}>MCP infrastructure · Automation · Onchain experiments</div>
      </div>
      <div style={{ width: 110, height: 10, background: "#d7ff64", borderRadius: 999 }} />
    </div>,
    size,
  );
}
