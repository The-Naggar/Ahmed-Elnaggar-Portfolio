import { useEffect } from "react";
import { useSceneStore } from "../utils/useSceneStore";

const DISMISS_KEYS = new Set([
  "w",
  "W",
  "ArrowUp",
  "s",
  "S",
  "ArrowDown",
  "a",
  "A",
  "ArrowLeft",
  "d",
  "D",
  "ArrowRight",
  "m",
  "M",
  "Escape",
]);

/**
 * Non-blocking 2D bottom-center hairline whisper strip replacing the 3D RPG speech bubble.
 * Dissolves cleanly on first steering key, map toggle, or dock approach.
 */
export default function OnboardingDialog() {
  const hasEntered = useSceneStore((s) => s.hasEntered);
  const currentScene = useSceneStore((s) => s.currentScene);
  const activeTrigger = useSceneStore((s) => s.activeTrigger);
  const isMapOpen = useSceneStore((s) => s.isMapOpen);
  const hasSeenOnboarding = useSceneStore((s) => s.hasSeenOnboarding);
  const setHasSeenOnboarding = useSceneStore((s) => s.setHasSeenOnboarding);

  useEffect(() => {
    if (!hasEntered || hasSeenOnboarding) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (DISMISS_KEYS.has(e.key)) {
        setHasSeenOnboarding(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasEntered, hasSeenOnboarding, setHasSeenOnboarding]);

  if (
    !hasEntered ||
    currentScene !== "river" ||
    hasSeenOnboarding ||
    Boolean(activeTrigger) ||
    isMapOpen
  ) {
    return null;
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: "max(28px, env(safe-area-inset-bottom))",
        left: 0,
        right: 0,
        margin: "0 auto",
        width: "fit-content",
        zIndex: 800,
        pointerEvents: "none",
        userSelect: "none",
        background: "rgba(7, 11, 18, 0.58)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(201, 169, 110, 0.22)",
        borderBottom: "1px solid rgba(201, 169, 110, 0.22)",
        padding: "9px 24px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        whiteSpace: "nowrap",
        fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
        fontSize: "10.5px",
        fontWeight: 400,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "#a69f93",
        animation: "fadeSlideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
      }}
    >
      <span>
        Steer <strong style={{ color: "#e5cfa0", fontWeight: 500 }}>W A S D</strong>
      </span>
      <span style={{ color: "rgba(201, 169, 110, 0.55)", fontSize: "9px" }}>◇</span>
      <span>
        Chart <strong style={{ color: "#e5cfa0", fontWeight: 500 }}>M</strong>
      </span>
      <span style={{ color: "rgba(201, 169, 110, 0.55)", fontSize: "9px" }}>◇</span>
      <span>Approach any pier to moor</span>
    </div>
  );
}
