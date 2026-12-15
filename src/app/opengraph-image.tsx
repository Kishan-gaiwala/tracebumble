import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt =
  "TraceBumble — Free Custom Name Tracing Worksheets";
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
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#FAF8F5",
          padding: "56px 64px",
          border: "14px solid #F59E0B",
          gap: "40px",
        }}
      >
        {/* Left Column: Branding & Value Prop */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#FEF3C7",
              padding: "10px 22px",
              borderRadius: "999px",
              border: "2px solid #F59E0B",
              fontSize: "22px",
              fontWeight: 700,
              color: "#92400E",
              alignSelf: "flex-start",
            }}
          >
            No Sign-Up • Instant US Letter PDF • Ages 3–6
          </div>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 800,
              color: "#111827",
              lineHeight: 1.1,
            }}
          >
            Free Custom Name Tracing Worksheets
          </div>
          <div
            style={{
              fontSize: "26px",
              fontWeight: 500,
              color: "#4B5563",
              lineHeight: 1.35,
            }}
          >
            TraceBumble.com — Names, Emergency Phone Numbers, Home Addresses &amp; Sight Words
          </div>
        </div>

        {/* Right Column: Mini Worksheet Preview */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "360px",
            height: "460px",
            backgroundColor: "#FFFFFF",
            borderRadius: "18px",
            border: "3px solid #E5E7EB",
            padding: "28px",
            justifyContent: "space-between",
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: 700,
              color: "#111827",
              borderBottom: "2px solid #E5E7EB",
              paddingBottom: "12px",
            }}
          >
            My Name Practice
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "26px",
            }}
          >
            <div
              style={{
                fontSize: "52px",
                fontWeight: 700,
                color: "#111827",
                borderBottom: "3px solid #374151",
                paddingBottom: "4px",
              }}
            >
              Sophia
            </div>
            <div
              style={{
                fontSize: "52px",
                fontWeight: 400,
                color: "#9CA3AF",
                borderBottom: "3px dashed #FCA5A5",
                paddingBottom: "4px",
              }}
            >
              Sophia
            </div>
            <div
              style={{
                fontSize: "52px",
                fontWeight: 400,
                color: "#D1D5DB",
                borderBottom: "3px solid #374151",
                paddingBottom: "4px",
              }}
            >
              Sophia
            </div>
          </div>
          <div
            style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "#F59E0B",
            }}
          >
            TraceBumble.com • Free &amp; COPPA-Safe
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
