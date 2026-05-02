import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Muscle and Shine Detailing — Mobile Auto Detailing Tri-Cities TN";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Blue accent bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "6px", background: "#1E40AF" }} />
        {/* Bottom accent */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "6px", background: "#1E40AF" }} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", padding: "60px" }}>
          <div style={{ fontSize: "56px", fontWeight: 700, color: "#ffffff", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            MUSCLE <span style={{ color: "#1E40AF" }}>&</span> SHINE
          </div>
          <div style={{ fontSize: "22px", color: "#C0C5CC", letterSpacing: "0.15em", textTransform: "uppercase" }}>
            DETAILING
          </div>
          <div style={{ width: "80px", height: "3px", background: "#1E40AF", margin: "8px 0" }} />
          <div style={{ fontSize: "28px", color: "#F5F5F5", textAlign: "center", maxWidth: "800px" }}>
            Mobile Auto Detailing · Paint Correction · Ceramic Coating
          </div>
          <div style={{ fontSize: "18px", color: "#9CA3AF", textAlign: "center" }}>
            Johnson City · Kingsport · Jonesborough · Greeneville · Churchill, TN
          </div>
          <div style={{ marginTop: "16px", padding: "12px 32px", background: "#1E40AF", borderRadius: "4px", fontSize: "18px", color: "#fff", fontWeight: 600 }}>
            (423) 367-6041 · muscleandshine.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
