import { useEffect, useState } from "react";
import { useSceneStore, type SceneType, DOCKS } from "../utils/useSceneStore";
import { DESTINATIONS } from "../data/portfolioData";

interface MapZone {
  id: SceneType;
  num: string;
  name: string;
  category: string;
  style: {
    top: string;
    left: string;
    width: string;
    height: string;
  };
  labelPos: "top" | "bottom";
}

const MAP_ZONES: MapZone[] = [
  {
    id: "overview",
    num: "01",
    name: "Overview",
    category: "About & Introduction",
    style: { top: "47%", left: "10%", width: "19%", height: "42%" },
    labelPos: "top",
  },
  {
    id: "skills",
    num: "03",
    name: "Skills",
    category: "Four Core Pillars",
    style: { top: "28%", left: "26%", width: "17%", height: "40%" },
    labelPos: "top",
  },
  {
    id: "tower",
    num: "05",
    name: "The Resume",
    category: "Cairo Tower & CV",
    style: { top: "2%", left: "44%", width: "12%", height: "38%" },
    labelPos: "bottom",
  },
  {
    id: "experience",
    num: "04",
    name: "Experience",
    category: "Career & Roles",
    style: { top: "20%", left: "60%", width: "19%", height: "36%" },
    labelPos: "bottom",
  },
  {
    id: "projects",
    num: "02",
    name: "Projects",
    category: "Silicon & Software",
    style: { top: "49%", left: "70%", width: "21%", height: "40%" },
    labelPos: "top",
  },
];

export default function FastTravelMap() {
  const isMapOpen = useSceneStore((state) => state.isMapOpen);
  const setMapOpen = useSceneStore((state) => state.setMapOpen);
  const setCurrentScene = useSceneStore((state) => state.setCurrentScene);
  const currentScene = useSceneStore((state) => state.currentScene);
  const [hoveredZone, setHoveredZone] = useState<SceneType | null>(null);

  useEffect(() => {
    if (!isMapOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMapOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMapOpen, setMapOpen]);

  if (!isMapOpen) return null;

  const handleZoneClick = (targetScene: SceneType) => {
    const dock = DOCKS.find((d) => d.id === targetScene);
    if (dock) {
      const currentRot = useSceneStore.getState().savedBoatTransform.rotationY;
      useSceneStore.getState().setBoatTransform({
        position: [dock.pos[0], 3.5, dock.pos[2]],
        rotationY: currentRot,
      });
    }

    setCurrentScene(targetScene);
    setMapOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chart of the Nile"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(4, 7, 13, 0.88)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        padding: "24px",
        animation: "veilFadeIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        userSelect: "none",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) setMapOpen(false);
      }}
    >
      {/* Plate Header */}
      <div
        style={{
          width: "100%",
          maxWidth: "980px",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "14px",
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              fontSize: "9.5px",
              fontWeight: 500,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#c9a96e",
              marginBottom: "4px",
            }}
          >
            Nocturnal Cartography · Cairo
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
            <h2
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: "28px",
                fontWeight: 400,
                color: "#f2ece1",
                letterSpacing: "0.02em",
                lineHeight: 1.1,
              }}
            >
              Chart of the Nile
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMapOpen(false)}
          className="cairo-hud-btn"
          style={{
            height: "36px",
            padding: "0 14px",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span>Close</span>
          <span style={{ color: "#6e685f" }}>×</span>
        </button>
      </div>

      {/* Architectural Framed Cartography Plate */}
      <div
        className="cairo-corners"
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "980px",
          maxHeight: "74dvh",
          aspectRatio: "1.84 / 1",
          padding: "8px",
          borderRadius: "2px",
          border: "1px solid rgba(201, 169, 110, 0.36)",
          background: "#070b13",
          boxShadow: "0 30px 80px rgba(0, 0, 0, 0.92)",
        }}
      >
        <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
        <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
        <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
        <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            overflow: "hidden",
            border: "1px solid rgba(201, 169, 110, 0.14)",
          }}
        >
          <img
            src="/fast-travel-map.webp"
            alt="Cairo Nile Cartography"
            decoding="async"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: "brightness(0.86) contrast(1.06) saturate(0.84)",
            }}
          />

          {/* Soft Radial Nocturnal Vignette Melting Edges into Obsidian Frame */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(5, 8, 15, 0.62) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Luminous Cartographic Compass Pins (Zero Dashed Boxes) */}
          {MAP_ZONES.map((zone) => {
            const isCurrent = currentScene === zone.id;
            const isHovered = hoveredZone === zone.id;

            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleZoneClick(zone.id)}
                onMouseEnter={() => setHoveredZone(zone.id)}
                onMouseLeave={() => setHoveredZone(null)}
                aria-label={`Travel to ${zone.num} ${zone.name}`}
                style={{
                  position: "absolute",
                  top: zone.style.top,
                  left: zone.style.left,
                  width: zone.style.width,
                  height: zone.style.height,
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                }}
              >
                {/* Brass Compass Ring + Rotated Diamond Core */}
                <div
                  style={{
                    position: "relative",
                    width: isHovered || isCurrent ? "34px" : "24px",
                    height: isHovered || isCurrent ? "34px" : "24px",
                    borderRadius: "50%",
                    border: `1px solid ${
                      isCurrent
                        ? "rgba(157, 180, 200, 0.85)"
                        : isHovered
                          ? "rgba(229, 207, 160, 0.9)"
                          : "rgba(201, 169, 110, 0.58)"
                    }`,
                    background: isHovered
                      ? "rgba(7, 11, 18, 0.58)"
                      : "rgba(7, 11, 18, 0.34)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      background: isCurrent ? "#9db4c8" : "#e5cfa0",
                      transform: "rotate(45deg)",
                    }}
                  />
                </div>

                {/* Quiet Always-Visible Cartographic Label */}
                <div
                  style={{
                    position: "absolute",
                    ...(zone.labelPos === "top"
                      ? { bottom: "calc(50% + 22px)" }
                      : { top: "calc(50% + 22px)" }),
                    background: "rgba(5, 8, 15, 0.82)",
                    border: `1px solid ${
                      isCurrent
                        ? "rgba(157, 180, 200, 0.45)"
                        : isHovered
                          ? "rgba(201, 169, 110, 0.56)"
                          : "rgba(201, 169, 110, 0.24)"
                    }`,
                    borderRadius: "2px",
                    padding: "4px 10px",
                    whiteSpace: "nowrap",
                    pointerEvents: "none",
                    transition: "border-color 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: isCurrent ? "#9db4c8" : "#f2ece1",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', Georgia, serif",
                        fontStyle: "italic",
                        fontSize: "12px",
                        color: isCurrent ? "#9db4c8" : "#c9a96e",
                      }}
                    >
                      {zone.num}
                    </span>
                    <span>{zone.name}</span>
                  </div>
                  {isHovered && (
                    <div
                      style={{
                        fontSize: "9.5px",
                        color: "#a69f93",
                        marginTop: "2px",
                        letterSpacing: "0.06em",
                        textAlign: "center",
                      }}
                    >
                      {zone.category}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline Quick-Index Footer */}
      <div
        style={{
          width: "100%",
          maxWidth: "980px",
          marginTop: "14px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          fontSize: "10px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#6e685f",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "14px" }}>
          {DESTINATIONS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => handleZoneClick(d.id)}
              style={{
                background: "transparent",
                border: "none",
                cursor: "pointer",
                color: currentScene === d.id ? "#e5cfa0" : "#a69f93",
                fontFamily: "inherit",
                fontSize: "inherit",
                letterSpacing: "inherit",
                textTransform: "inherit",
              }}
            >
              {d.num} {d.shortLabel}
            </button>
          ))}
        </div>
        <span>M or Esc to close</span>
      </div>
    </div>
  );
}
