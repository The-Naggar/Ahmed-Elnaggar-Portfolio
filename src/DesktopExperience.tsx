import { Suspense, lazy, useEffect, useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import EntryOverlay from "./pages/EntryOverlay";
import OnboardingDialog from "./components/OnboardingDialog";
import DockPrompt from "./components/DockPrompt";
import ReturnButton from "./components/ReturnButton";
import NileProgressRail from "./components/NileProgressRail";
import MapToggleButton from "./components/MapToggleButton";
import FastTravelMap from "./components/FastTravelMap";
import { useSceneStore } from "./utils/useSceneStore";

const RiverScene = lazy(() => import("./components/Scene"));
const OverviewScene = lazy(() => import("./pages/OverviewScene"));
const ProjectsScene = lazy(() => import("./pages/ProjectsScene"));
const SkillsScene = lazy(() => import("./pages/SkillsScene"));
const ExperienceScene = lazy(() => import("./pages/ExperienceScene"));
const TowerScene = lazy(() => import("./pages/TowerScene"));

const CAPPED_DPR =
  typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1;

interface DesktopExperienceProps {
  showMobileExit?: boolean;
  onExitToMobile?: () => void;
}

export default function DesktopExperience({
  showMobileExit = false,
  onExitToMobile,
}: DesktopExperienceProps) {
  const hasEntered = useSceneStore((state) => state.hasEntered);
  const soundEnabled = useSceneStore((state) => state.soundEnabled);
  const currentScene = useSceneStore((state) => state.currentScene);
  const setPerfFactor = useSceneStore((state) => state.setPerfFactor);

  // Smooth midnight crossfade veil when transitioning between river & building scenes
  const [renderedScene, setRenderedScene] = useState(currentScene);
  const [veilOpacity, setVeilOpacity] = useState(0);
  const prevSceneRef = useRef(currentScene);

  useEffect(() => {
    if (currentScene === prevSceneRef.current) return;
    prevSceneRef.current = currentScene;

    const fadeOutTimer = setTimeout(() => {
      setVeilOpacity(1);
    }, 0);
    const swapTimer = setTimeout(() => {
      setRenderedScene(currentScene);
      setVeilOpacity(0);
    }, 260);

    return () => {
      clearTimeout(fadeOutTimer);
      clearTimeout(swapTimer);
    };
  }, [currentScene]);

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100dvh",
        overflow: "hidden",
        background: "#02050d",
      }}
    >
      {/* Lifted Ambient Cairo Soundscape — muteable anytime from Top HUD */}
      {hasEntered && soundEnabled && (
        <div style={{ display: "none" }}>
          <iframe
            src="https://www.youtube.com/embed/7gtIh5dF9Xk?autoplay=1&loop=1&playlist=7gtIh5dF9Xk&enablejsapi=1"
            allow="autoplay"
            title="Cairo Midnight Atmosphere"
          />
        </div>
      )}

      {/* 1. Sculptural Exhibition Entry Curtain */}
      <EntryOverlay />

      {/* 2. Unified 3-Zone Editorial Top HUD & Bottom Whisper/Mooring Cues */}
      <ReturnButton />
      <NileProgressRail />
      <MapToggleButton
        showMobileExit={showMobileExit}
        onExitToMobile={onExitToMobile}
      />
      <OnboardingDialog />
      <DockPrompt />
      <FastTravelMap />

      {/* 3. Midnight Crossfade Veil for Seamless Scene Transitions */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          background: "#02050d",
          opacity: veilOpacity,
          transition: "opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: "none",
          zIndex: 850,
        }}
      />

      {/* 4. Unified AgX Filmic 3D WebGL Canvas Router (Original Camera Behavior Restored) */}
      <Canvas
        frameloop={hasEntered ? "always" : "demand"}
        dpr={CAPPED_DPR}
        gl={{
          antialias: true,
          autoClear: true,
          powerPreference: "high-performance",
          toneMapping: THREE.AgXToneMapping,
          toneMappingExposure: 0.96,
        }}
        style={{ width: "100vw", height: "100dvh" }}
      >
        <PerformanceMonitor
          onIncline={() => setPerfFactor(1.0)}
          onDecline={() => setPerfFactor(0.6)}
          onChange={({ factor }) => setPerfFactor(Math.max(0.5, factor))}
        />

        {/* Original Showcase Camera Restored ([0, 40, 56], fov=45) */}
        {renderedScene !== "river" && (
          <PerspectiveCamera
            makeDefault
            position={[0, 40, 56]}
            fov={45}
            near={0.5}
            far={1000}
          />
        )}

        <Suspense fallback={null}>
          {renderedScene === "river" && <RiverScene />}
          {renderedScene === "overview" && <OverviewScene />}
          {renderedScene === "projects" && <ProjectsScene />}
          {renderedScene === "skills" && <SkillsScene />}
          {renderedScene === "experience" && <ExperienceScene />}
          {renderedScene === "tower" && <TowerScene />}
        </Suspense>
      </Canvas>
    </div>
  );
}
