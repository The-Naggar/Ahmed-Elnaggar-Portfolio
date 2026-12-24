import { useState, useEffect, useRef } from "react";
import { useProgress } from "@react-three/drei";
import { useSceneStore } from "../utils/useSceneStore";
import { shishSound } from "../utils/audio";

export default function EntryOverlay() {
  const { progress, active, errors } = useProgress();
  const hasEntered = useSceneStore((s) => s.hasEntered);
  const setHasEntered = useSceneStore((s) => s.setHasEntered);
  const setSoundEnabled = useSceneStore((s) => s.setSoundEnabled);

  const [fadeOut, setFadeOut] = useState(false);
  const [overlayDone, setOverlayDone] = useState(hasEntered);
  const [fallbackReady, setFallbackReady] = useState(false);

  const unmountTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (progress >= 100 || errors.length > 0) return;
    const t = setTimeout(() => {
      if (!active) {
        setFallbackReady(true);
      }
    }, 3500);
    return () => clearTimeout(t);
  }, [progress, active, errors.length]);

  useEffect(() => {
    return () => {
      if (unmountTimerRef.current) clearTimeout(unmountTimerRef.current);
    };
  }, []);

  const isLoaded = progress >= 100 || errors.length > 0 || fallbackReady;
  const displayProgress =
    isLoaded && progress < 100 ? 100 : Math.round(progress);

  const enterVoyage = (withSound: boolean) => {
    if (fadeOut || overlayDone) return;
    setSoundEnabled(withSound);
    shishSound.setEnabled(withSound);
    if (withSound) {
      shishSound.unlock();
    }
    setFadeOut(true);
    setHasEntered(true);
    unmountTimerRef.current = setTimeout(() => {
      setOverlayDone(true);
    }, 850);
  };

  if (overlayDone) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100dvh",
        zIndex: 9999,
        backgroundColor: "#05080f",
        backgroundImage:
          "radial-gradient(ellipse at 76% 18%, rgba(157, 180, 200, 0.11) 0%, rgba(5, 8, 15, 0) 58%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "clamp(36px, 8vw, 110px)",
        opacity: fadeOut ? 0 : 1,
        transition: "opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1)",
        pointerEvents: fadeOut ? "none" : "all",
        overflow: "hidden",
      }}
    >
      {/* Inset Architectural Perimeter Frame */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: "clamp(16px, 3vw, 34px)",
          border: "1px solid rgba(201, 169, 110, 0.16)",
          pointerEvents: "none",
        }}
      >
        <span className="cairo-corner cairo-corner-tl" />
        <span className="cairo-corner cairo-corner-tr" />
        <span className="cairo-corner cairo-corner-bl" />
        <span className="cairo-corner cairo-corner-br" />
      </div>

      {/* Subtle Architectural Corner Frame Only (Arabic text removed) */}

      {/* Sculptural Exhibition Title Stack */}
      <div style={{ maxWidth: "600px", position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            marginBottom: "22px",
          }}
        >
          <span
            style={{
              width: "28px",
              height: "1px",
              background: "rgba(201, 169, 110, 0.65)",
            }}
          />
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#c9a96e",
            }}
          >
            Cairo Corniche · 30.04° N, 31.24° E
          </span>
        </div>

        <h1
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3rem, 6.8vw, 5.4rem)",
            fontWeight: 400,
            color: "#f2ece1",
            lineHeight: 1.02,
            letterSpacing: "-0.01em",
            margin: "0 0 24px 0",
          }}
        >
          The Nile
          <br />
          <span style={{ fontStyle: "italic", color: "#e5cfa0" }}>
            at Midnight
          </span>
        </h1>

        {/* Hairline Brass Accent */}
        <div
          style={{
            width: "52px",
            height: "1px",
            background: "rgba(201, 169, 110, 0.5)",
            marginBottom: "20px",
          }}
        />

        <p
          style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
            fontSize: "14.5px",
            fontWeight: 300,
            lineHeight: 1.72,
            color: "#a69f93",
            maxWidth: "460px",
            marginBottom: "40px",
          }}
        >
          Ahmed Elnaggar — Computer Engineering monograph spanning Sky130A
          silicon design, full-stack systems, and nocturnal Cairo architecture.
        </p>

        {/* Seamless Loader -> Unified Entrance CTA */}
        <div style={{ minHeight: "56px" }}>
          {!isLoaded ? (
            <div style={{ width: "100%", maxWidth: "340px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: "10px",
                  fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#a69f93",
                }}
              >
                <span>Preparing the Corniche</span>
                <span
                  style={{
                    color: "#e5cfa0",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {displayProgress}%
                </span>
              </div>

              <div
                style={{
                  width: "100%",
                  height: "1px",
                  background: "rgba(201, 169, 110, 0.16)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${displayProgress}%`,
                    height: "100%",
                    background:
                      "linear-gradient(90deg, rgba(201, 169, 110, 0.45) 0%, #e5cfa0 100%)",
                    transition: "width 0.3s ease-out",
                  }}
                />
              </div>
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "24px",
                animation: "fadeSlideUp 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              <button
                type="button"
                onClick={() => enterVoyage(true)}
                className="cairo-hud-btn"
                style={{
                  padding: "14px 30px",
                  background: "rgba(201, 169, 110, 0.09)",
                  border: "1px solid rgba(201, 169, 110, 0.56)",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#f2ece1",
                }}
              >
                Enter the Voyage
              </button>

              <button
                type="button"
                onClick={() => enterVoyage(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(201, 169, 110, 0.3)",
                  padding: "4px 0",
                  fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
                  fontSize: "11px",
                  fontWeight: 400,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "#a69f93",
                  cursor: "pointer",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#f2ece1";
                  e.currentTarget.style.borderBottomColor = "#e5cfa0";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#a69f93";
                  e.currentTarget.style.borderBottomColor =
                    "rgba(201, 169, 110, 0.3)";
                }}
              >
                Enter without sound
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
