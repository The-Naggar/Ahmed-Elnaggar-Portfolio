import { useEffect, useCallback, useState } from "react";
import { useSceneStore } from "../utils/useSceneStore";
import { DESTINATIONS } from "../data/portfolioData";

export default function DockPrompt() {
  const hasEntered = useSceneStore((state) => state.hasEntered);
  const currentScene = useSceneStore((state) => state.currentScene);
  const activeTrigger = useSceneStore((state) => state.activeTrigger);
  const dockingTarget = useSceneStore((state) => state.dockingTarget);
  const setDockingTarget = useSceneStore((state) => state.setDockingTarget);
  const [hovered, setHovered] = useState(false);

  const handleDockEnter = useCallback(() => {
    if (!activeTrigger || dockingTarget) return;
    // Trigger cinematic disembark & Corniche walk-to-building sequence
    setDockingTarget(activeTrigger);
  }, [activeTrigger, dockingTarget, setDockingTarget]);

  useEffect(() => {
    if (!hasEntered || !activeTrigger || currentScene !== "river" || dockingTarget) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (useSceneStore.getState().isMapOpen) return;
      if (
        e.key === "e" ||
        e.key === "E" ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        e.preventDefault();
        handleDockEnter();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasEntered, activeTrigger, currentScene, dockingTarget, handleDockEnter]);

  if (!hasEntered || !activeTrigger || currentScene !== "river" || dockingTarget) {
    return null;
  }

  const dest = DESTINATIONS.find((d) => d.id === activeTrigger);
  const numeral = dest ? dest.num : "01";
  const label = dest ? dest.shortLabel : "Destination";

  return (
    <button
      type="button"
      onClick={handleDockEnter}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cairo-corners"
      style={{
        position: "fixed",
        bottom: "max(30px, env(safe-area-inset-bottom))",
        left: 0,
        right: 0,
        margin: "0 auto",
        width: "fit-content",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        gap: "20px",
        background: hovered
          ? "rgba(12, 17, 26, 0.9)"
          : "rgba(7, 11, 18, 0.78)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: hovered
          ? "1px solid rgba(201, 169, 110, 0.56)"
          : "1px solid rgba(201, 169, 110, 0.32)",
        borderRadius: "2px",
        padding: "13px 24px",
        color: "#f2ece1",
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.75)",
        userSelect: "none",
        cursor: "pointer",
        transition: "border-color 0.25s ease, background 0.25s ease",
        animation: "fadeSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      }}
    >
      <span className="cairo-corner cairo-corner-tl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-tr" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-bl" aria-hidden="true" />
      <span className="cairo-corner cairo-corner-br" aria-hidden="true" />

      {/* Column 1: Editorial Numeral */}
      <span
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic",
          fontSize: "28px",
          fontWeight: 500,
          color: "#c9a96e",
          lineHeight: 1,
        }}
      >
        {numeral}
      </span>

      <span
        aria-hidden="true"
        style={{
          width: "1px",
          height: "28px",
          background: "rgba(201, 169, 110, 0.22)",
        }}
      />

      {/* Column 2: Title Stack */}
      <span
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: "2px",
        }}
      >
        <span
          style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
            fontSize: "9.5px",
            fontWeight: 500,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#a69f93",
          }}
        >
          Mooring Approach
        </span>
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "21px",
            fontWeight: 500,
            color: "#f2ece1",
            lineHeight: 1.15,
          }}
        >
          The {label}
        </span>
      </span>

      <span
        aria-hidden="true"
        style={{
          width: "1px",
          height: "28px",
          background: "rgba(201, 169, 110, 0.22)",
        }}
      />

      {/* Column 3: Quiet Moor Action + Bare Key Square */}
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          fontSize: "10.5px",
          fontWeight: 500,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#e5cfa0",
        }}
      >
        <span>Moor</span>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "22px",
            height: "22px",
            border: "1px solid rgba(201, 169, 110, 0.38)",
            borderRadius: "2px",
            fontSize: "10px",
            color: "#f2ece1",
          }}
        >
          E
        </span>
        <span
          style={{
            display: "inline-block",
            transition: "transform 0.22s ease",
            transform: hovered ? "translateX(3px)" : "translateX(0)",
          }}
        >
          →
        </span>
      </span>
    </button>
  );
}
