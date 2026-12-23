import { ImageResponse } from "next/og";
import { Pixel } from "@/components/portfolio/Pixel";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#b7e3ff",
        borderRadius: 12,
      }}
    >
      <Pixel name="bot" size={54} />
    </div>,
    size,
  );
}
