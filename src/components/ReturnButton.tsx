import { useEffect } from "react";
import { useSceneStore } from "../utils/useSceneStore";

export default function ReturnButton() {
  const hasEntered = useSceneStore((state) => state.hasEntered);
  const currentScene = useSceneStore((state) => state.currentScene);
  const setCurrentScene = useSceneStore((state) => state.setCurrentScene);

  // Escape or Backspace returns to the river ONLY when FastTravelMap is closed
  useEffect(() => {
    if (!hasEntered || currentScene === "river") return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (useSceneStore.getState().isMapOpen) return;
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "Escape" || e.key === "Backspace") {
        setCurrentScene("river");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasEntered, currentScene, setCurrentScene]);

  if (!hasEntered) return null;

  // On the Nile river: quiet editorial signature in top-left
  if (currentScene === "river") {
    return (
      <div
        style={{
          position: "fixed",
          top: "max(28px, env(safe-area-inset-top))",
          left: "max(26px, env(safe-area-inset-left))",
          zIndex: 900,
          pointerEvents: "none",
          userSelect: "none",
          fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "rgba(242, 236, 225, 0.58)",
        }}
      >
        Ahmed Elnaggar
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setCurrentScene("river")}
      className="cairo-hud-btn"
      style={{
        position: "fixed",
        top: "max(22px, env(safe-area-inset-top))",
        left: "max(24px, env(safe-area-inset-left))",
        zIndex: 1000,
        height: "38px",
        padding: "0 16px",
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        fontSize: "10.5px",
        fontWeight: 500,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      <span>Return to Nile</span>
      <span
        style={{
          fontSize: "9.5px",
          color: "#6e685f",
          letterSpacing: "0.14em",
          marginLeft: "2px",
        }}
      >
        ESC
      </span>
    </button>
  );
}
