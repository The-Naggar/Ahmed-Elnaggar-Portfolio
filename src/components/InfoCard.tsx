import React from "react";

export interface InfoCardProps {
  title: string;
  eyebrow?: string;
  compact?: boolean;
  children: React.ReactNode;
}

// Museum Exhibition Plaque — Midnight Obsidian (#0E131C -> #070A10) + Aged Khedivial Brass (#C9A96E)
export default function InfoCard({
  title,
  eyebrow,
  compact = false,
  children,
}: InfoCardProps) {
  return (
    <div
      className="cairo-corners"
      style={{
        position: "relative",
        background:
          "radial-gradient(ellipse at 50% 0%, rgba(201, 169, 110, 0.08) 0%, transparent 56%), linear-gradient(168deg, rgba(14, 19, 28, 0.97) 0%, rgba(7, 10, 16, 0.99) 100%)",
        border: "1px solid rgba(201, 169, 110, 0.36)",
        borderRadius: "2px",
        padding: compact ? "26px 30px" : "34px 38px",
        color: "#f2ece1",
        boxShadow: "0 28px 70px rgba(0, 0, 0, 0.85)",
        width: compact ? "600px" : "632px",
        boxSizing: "border-box",
      }}
    >
      {/* Inset architectural hairline frame */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "8px",
          border: "1px solid rgba(201, 169, 110, 0.11)",
          pointerEvents: "none",
        }}
      />
      <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

      {eyebrow && (
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#c9a96e",
            marginBottom: "6px",
          }}
        >
          {eyebrow}
        </div>
      )}

      <h2
        style={{
          margin: compact ? "0 0 12px 0" : "0 0 16px 0",
          color: "#f2ece1",
          fontSize: compact ? "28px" : "33px",
          fontWeight: 500,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.02em",
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>

      {/* Hairline Brass Divider with Rotated Diamond */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: compact ? "14px" : "18px",
        }}
      >
        <span
          style={{
            width: "5px",
            height: "5px",
            background: "#c9a96e",
            transform: "rotate(45deg)",
            flexShrink: 0,
          }}
        />
        <span
          style={{
            flex: 1,
            height: "1px",
            background:
              "linear-gradient(90deg, rgba(201, 169, 110, 0.42) 0%, rgba(201, 169, 110, 0.08) 100%)",
          }}
        />
      </div>

      <div
        style={{
          fontSize: compact ? "14.5px" : "15.5px",
          lineHeight: compact ? "1.65" : "1.74",
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          fontWeight: 300,
          color: "#d6cfc3",
        }}
      >
        {children}
      </div>
    </div>
  );
}
