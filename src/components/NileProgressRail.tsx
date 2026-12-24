import { useState } from "react";
import { DESTINATIONS, type DestinationId } from "../data/portfolioData";
import { DOCKS, useSceneStore } from "../utils/useSceneStore";

/**
 * Whisper-thin top-center Nile Progress Rail (01 — 02 — 03 — 04 — 05).
 * Shows current/approaching dock and allows one-click navigation without opening the chart.
 */
export default function NileProgressRail() {
  const hasEntered = useSceneStore((s) => s.hasEntered);
  const currentScene = useSceneStore((s) => s.currentScene);
  const activeTrigger = useSceneStore((s) => s.activeTrigger);
  const setCurrentScene = useSceneStore((s) => s.setCurrentScene);
  const setHasSeenOnboarding = useSceneStore((s) => s.setHasSeenOnboarding);
  const [hoveredId, setHoveredId] = useState<DestinationId | null>(null);

  if (!hasEntered) return null;

  const activeId = currentScene !== "river" ? currentScene : activeTrigger;

  const handleWarp = (id: DestinationId) => {
    const dock = DOCKS.find((d) => d.id === id);
    if (dock) {
      const currentRot = useSceneStore.getState().savedBoatTransform.rotationY;
      useSceneStore.getState().setBoatTransform({
        position: [dock.pos[0], 3.5, dock.pos[2]],
        rotationY: currentRot,
      });
    }
    setHasSeenOnboarding(true);
    setCurrentScene(id);
  };

  const hoveredMeta = hoveredId
    ? DESTINATIONS.find((d) => d.id === hoveredId)
    : null;

  return (
    <div
      className="nile-progress-rail"
      style={{
        position: "fixed",
        top: "max(22px, env(safe-area-inset-top))",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 950,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        userSelect: "none",
      }}
    >
      <style>{`
        @media (max-width: 820px) {
          .nile-progress-rail {
            display: none !important;
          }
        }
      `}</style>

      <nav
        aria-label="Nile destinations"
        style={{
          height: "38px",
          padding: "0 16px",
          background: "rgba(7, 11, 18, 0.56)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(201, 169, 110, 0.18)",
          borderRadius: "2px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {DESTINATIONS.map((dest, idx) => {
          const isCurrent = activeId === dest.id;
          const isHovered = hoveredId === dest.id;

          return (
            <div
              key={dest.id}
              style={{ display: "flex", alignItems: "center", gap: "8px" }}
            >
              <button
                type="button"
                onClick={() => handleWarp(dest.id)}
                onMouseEnter={() => setHoveredId(dest.id)}
                onMouseLeave={() => setHoveredId(null)}
                aria-label={`${dest.num} ${dest.shortLabel}`}
                style={{
                  position: "relative",
                  background: "transparent",
                  border: "none",
                  padding: "4px 4px",
                  cursor: "pointer",
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontStyle: isCurrent ? "italic" : "normal",
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.06em",
                  color: isCurrent
                    ? "#e5cfa0"
                    : isHovered
                      ? "#f2ece1"
                      : "#8a8378",
                  transition: "color 0.2s ease",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <span>{dest.num}</span>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    bottom: "-3px",
                    width: "4px",
                    height: "4px",
                    background: isCurrent ? "#e5cfa0" : "transparent",
                    transform: "rotate(45deg)",
                    transition: "background 0.2s ease",
                  }}
                />
              </button>

              {idx < DESTINATIONS.length - 1 && (
                <span
                  aria-hidden="true"
                  style={{
                    width: "16px",
                    height: "1px",
                    background: "rgba(201, 169, 110, 0.22)",
                  }}
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* Whisper Hover Caption */}
      <div
        style={{
          height: "14px",
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          fontSize: "9.5px",
          fontWeight: 500,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "#a69f93",
          opacity: hoveredMeta ? 1 : 0,
          transition: "opacity 0.2s ease",
          pointerEvents: "none",
        }}
      >
        {hoveredMeta ? hoveredMeta.shortLabel : ""}
      </div>
    </div>
  );
}
