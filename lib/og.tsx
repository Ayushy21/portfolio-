import { ImageResponse } from "next/og";
import { Pixel } from "@/components/portfolio/Pixel";
import { site } from "@/data/site";
import { selectedProjects } from "@/data/portfolio";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt =
  "Ayush Yadav, software engineer in Bengaluru building full-stack apps and evaluating AI agents.";

export function renderOgCard() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#fff9eb",
        color: "#142137",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "24px 66px",
          fontSize: 26,
          fontWeight: 700,
        }}
      >
        <span>Ayush’s Lab</span>
        <span>{site.location}</span>
      </div>
      <div
        style={{
          display: "flex",
          flex: 1,
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 72px 0 66px",
          backgroundColor: "#b7e3ff",
          borderTop: "4px solid #142137",
          borderBottom: "4px solid #142137",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            letterSpacing: -5,
            fontSize: 100,
            fontWeight: 700,
            lineHeight: 1.08,
          }}
        >
          <div>Hey, I’m</div>
          <div style={{ display: "flex" }}>
            {site.name}
            <span style={{ color: "#f56423" }}>.</span>
          </div>
          <div style={{ fontSize: 33, letterSpacing: -1, marginTop: 20 }}>
            {site.role}
          </div>
        </div>
        <Pixel name="bot" size={285} />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "24px 66px",
          fontSize: 23,
        }}
      >
        <span>{`${selectedProjects.length} interactive projects`}</span>
        <span>Engineering portfolio</span>
      </div>
    </div>,
    ogSize,
  );
}
