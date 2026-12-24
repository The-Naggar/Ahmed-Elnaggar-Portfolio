import { useEffect } from "react";
import { useSceneStore } from "../utils/useSceneStore";
import { shishSound } from "../utils/audio";

interface MapToggleButtonProps {
  showMobileExit?: boolean;
  onExitToMobile?: () => void;
}

export default function MapToggleButton({
  showMobileExit = false,
  onExitToMobile,
}: MapToggleButtonProps) {
  const hasEntered = useSceneStore((state) => state.hasEntered);
  const isMapOpen = useSceneStore((state) => state.isMapOpen);
  const setMapOpen = useSceneStore((state) => state.setMapOpen);
  const soundEnabled = useSceneStore((state) => state.soundEnabled);
  const setSoundEnabled = useSceneStore((state) => state.setSoundEnabled);

  // Single owner of 'M' keyboard shortcut (gated on hasEntered)
  useEffect(() => {
    if (!hasEntered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "m" || e.key === "M") {
        e.preventDefault();
        setMapOpen(!useSceneStore.getState().isMapOpen);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasEntered, setMapOpen]);

  if (!hasEntered) return null;

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    shishSound.setEnabled(next);
    if (next) shishSound.unlock();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "max(22px, env(safe-area-inset-top))",
        right: "max(24px, env(safe-area-inset-right))",
        zIndex: 9000,
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      {showMobileExit && onExitToMobile && (
        <button
          type="button"
          onClick={onExitToMobile}
          className="cairo-hud-btn"
          style={{
            height: "38px",
            padding: "0 13px",
            fontSize: "10px",
            fontWeight: 500,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#a69f93",
          }}
        >
          Mobile
        </button>
      )}

      {/* Bare Hairline Audio Mute / Unmute Toggle */}
      <button
        type="button"
        onClick={handleToggleSound}
        className="cairo-hud-btn"
        aria-label={soundEnabled ? "Mute ambient sound" : "Enable ambient sound"}
        aria-pressed={soundEnabled}
        title={soundEnabled ? "Mute Sound" : "Enable Sound"}
        style={{
          width: "38px",
          height: "38px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: soundEnabled ? "#c9a96e" : "#6e685f",
        }}
      >
        {soundEnabled ? (
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          </svg>
        ) : (
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </button>

      {/* Nile Chart Trigger */}
      <button
        type="button"
        onClick={() => setMapOpen(!isMapOpen)}
        className="cairo-hud-btn"
        title="Open Chart of the Nile (Press M)"
        style={{
          height: "38px",
          padding: "0 15px",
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
          stroke="#c9a96e"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>

        <span>Chart</span>
        <span
          style={{
            fontSize: "9.5px",
            color: "#6e685f",
            letterSpacing: "0.12em",
          }}
        >
          M
        </span>
      </button>
    </div>
  );
}
