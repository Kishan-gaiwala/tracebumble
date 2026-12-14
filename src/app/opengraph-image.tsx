import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "TraceBumble — Free Printable Name Tracing & Kids Worksheets";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#FAF8F5",
          padding: "60px",
          border: "16px solid #F59E0B",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
            backgroundColor: "#FEF3C7",
            padding: "12px 28px",
            borderRadius: "999px",
            border: "3px solid #F59E0B",
            fontSize: "28px",
            fontWeight: 700,
            color: "#92400E",
          }}
        >
          100% Free • No Sign-Up • US Letter 8.5&quot;×11&quot;
        </div>
        <div
          style={{
            fontSize: "72px",
            fontWeight: 800,
            color: "#111827",
            textAlign: "center",
            lineHeight: 1.15,
            marginBottom: "20px",
          }}
        >
          TraceBumble
        </div>
        <div
          style={{
            fontSize: "36px",
            fontWeight: 600,
            color: "#374151",
            textAlign: "center",
            maxWidth: "900px",
            lineHeight: 1.35,
          }}
        >
          Printable Name Tracing, Safety Info, Sight Words &amp; ABC Worksheets for Kids Ages 3–6
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
