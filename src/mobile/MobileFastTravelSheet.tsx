import { useEffect } from "react";
import { DESTINATIONS, type DestinationId } from "../data/portfolioData";

interface MobileFastTravelSheetProps {
  isOpen: boolean;
  activeDestination: DestinationId;
  onSelect: (id: DestinationId) => void;
  onClose: () => void;
}

export default function MobileFastTravelSheet({
  isOpen,
  activeDestination,
  onSelect,
  onClose,
}: MobileFastTravelSheetProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chart of the Nile"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9900,
        background: "rgba(4, 7, 13, 0.86)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        padding: "0",
      }}
    >
      <div
        className="nile-scroll"
        style={{
          width: "100%",
          maxWidth: "560px",
          maxHeight: "88dvh",
          background: "#070b13",
          borderTop: "1px solid rgba(201, 169, 110, 0.42)",
          borderLeft: "1px solid rgba(201, 169, 110, 0.2)",
          borderRight: "1px solid rgba(201, 169, 110, 0.2)",
          borderRadius: "4px 4px 0 0",
          padding: "18px 18px max(18px, env(safe-area-inset-bottom))",
          boxShadow: "0 -20px 60px rgba(0, 0, 0, 0.85)",
          animation: "fadeSlideUp 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "14px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "9.5px",
                fontWeight: 500,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#c9a96e",
                marginBottom: "3px",
              }}
            >
              Nocturnal Cartography
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px" }}>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontSize: "24px",
                  fontWeight: 400,
                  color: "#f2ece1",
                }}
              >
                Chart of the Nile
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close chart"
            className="cairo-hud-btn"
            style={{
              minWidth: "44px",
              minHeight: "44px",
              fontSize: "15px",
              color: "#a69f93",
            }}
          >
            ×
          </button>
        </div>

        {/* Framed Nocturnal Map Preview */}
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1.84 / 1",
            borderRadius: "2px",
            overflow: "hidden",
            border: "1px solid rgba(201, 169, 110, 0.32)",
            marginBottom: "14px",
            background: "#05080f",
          }}
        >
          <img
            src="/fast-travel-map.webp"
            alt="Cairo Nile Cartography"
            loading="lazy"
            decoding="async"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "brightness(0.86) contrast(1.05) saturate(0.84)",
            }}
          />
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(5, 8, 15, 0.58) 100%)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Hairline Destination Index */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {DESTINATIONS.map((dest) => {
            const isCurrent = dest.id === activeDestination;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => {
                  onSelect(dest.id);
                  onClose();
                }}
                style={{
                  width: "100%",
                  minHeight: "52px",
                  padding: "11px 14px",
                  borderRadius: "2px",
                  background: isCurrent
                    ? "rgba(201, 169, 110, 0.1)"
                    : "rgba(14, 19, 28, 0.72)",
                  border: isCurrent
                    ? "1px solid rgba(201, 169, 110, 0.56)"
                    : "1px solid rgba(201, 169, 110, 0.2)",
                  color: "#f2ece1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
                  <span
                    style={{
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      fontStyle: "italic",
                      fontSize: "18px",
                      fontWeight: 500,
                      color: isCurrent ? "#e5cfa0" : "#c9a96e",
                      flexShrink: 0,
                    }}
                  >
                    {dest.num}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: "13.5px",
                        fontWeight: 500,
                        color: "#f2ece1",
                      }}
                    >
                      {dest.shortLabel}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontSize: "11.5px",
                        fontWeight: 300,
                        color: "#a69f93",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {dest.subtitle}
                    </div>
                  </div>
                </div>

                <span
                  style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: "10px",
                    fontWeight: 500,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: isCurrent ? "#9db4c8" : "#c9a96e",
                    flexShrink: 0,
                  }}
                >
                  {isCurrent ? "Docked" : "Visit →"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
