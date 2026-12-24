import React from "react";
import { shishSound } from "../utils/audio";

interface MobileShishCardProps {
  title: string;
  subtitle?: string;
  badge?: string;
  featured?: boolean;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

export default function MobileShishCard({
  title,
  subtitle,
  badge,
  featured = false,
  isOpen,
  onToggle,
  children,
}: MobileShishCardProps) {
  const handlePress = () => {
    if (isOpen) {
      shishSound.playClose();
    } else {
      shishSound.playOpen();
    }
    onToggle();
  };

  return (
    <article
      className="shish-card-shell cairo-corners"
      data-open={isOpen ? "true" : "false"}
      data-featured={featured ? "true" : "false"}
    >
      <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

      <button
        type="button"
        className="shish-header-btn"
        aria-expanded={isOpen}
        onClick={handlePress}
      >
        {/* Oiled Espresso-Walnut Shish Double Doors */}
        <span className="shish-door shish-door-left" aria-hidden="true" />
        <span className="shish-door shish-door-right" aria-hidden="true" />

        {/* Header Stack */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            minWidth: 0,
            flex: 1,
          }}
        >
          {badge && (
            <span
              style={{
                alignSelf: "flex-start",
                fontSize: "9.5px",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#e5cfa0",
                background: "rgba(201, 169, 110, 0.1)",
                border: "1px solid rgba(201, 169, 110, 0.36)",
                borderRadius: "2px",
                padding: "2px 8px",
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              {badge}
            </span>
          )}
          <span
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "22px",
              fontWeight: 500,
              color: featured ? "#e5cfa0" : "#f2ece1",
              letterSpacing: "0.02em",
              lineHeight: 1.2,
              wordBreak: "break-word",
            }}
          >
            {title}
          </span>
          {subtitle && (
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
                fontSize: "12px",
                fontWeight: 300,
                color: "#a69f93",
                lineHeight: 1.35,
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        {/* Minimalist Aged-Brass Diamond Latch */}
        <span
          aria-hidden="true"
          style={{
            position: "relative",
            zIndex: 1,
            flexShrink: 0,
            width: "28px",
            height: "28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: isOpen ? "#e5cfa0" : "#c9a96e",
            transition: "transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>

      {/* Expandable Midnight Obsidian Plaque Body */}
      <div className="shish-body-collapse">
        <div className="shish-body-inner">
          <div
            style={{
              padding: "16px 18px 20px",
              borderTop: "1px solid rgba(201, 169, 110, 0.2)",
              fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              fontSize: "14px",
              fontWeight: 300,
              lineHeight: 1.7,
              color: "#d6cfc3",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </div>
        </div>
      </div>
    </article>
  );
}
