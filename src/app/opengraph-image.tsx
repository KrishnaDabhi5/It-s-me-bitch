import { ImageResponse } from "next/og";

export const alt = "Krishna Dabhi: Upwork bidding and LinkedIn management";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f6f3ec",
          color: "#111513",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 28, color: "#1f6f54", fontWeight: 600 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "#111513",
              color: "#f6f3ec",
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
            }}
          >
            KD
          </div>
          Krishna Dabhi
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2 }}>
            Turn Upwork bids and LinkedIn conversations into paying clients.
          </div>
          <div style={{ fontSize: 30, color: "#39423e" }}>
            Business development partner for freelancers, agencies and founders.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
