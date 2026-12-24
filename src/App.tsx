import { useEffect, Suspense, lazy } from "react";
import { useSceneStore } from "./utils/useSceneStore";
import { useExperienceMode } from "./utils/useExperienceMode";
import MobilePortfolio from "./mobile/MobilePortfolio";

// Hard code-split gate: Mobile Edition downloads 0 bytes of Three.js, R3F, Drei, or GLBs
const DesktopExperience = lazy(() => import("./DesktopExperience"));

const SCENE_TITLES: Record<string, string> = {
  river: "Ahmed Elnaggar | Portfolio",
  overview: "Overview | Ahmed Elnaggar",
  projects: "Projects | Ahmed Elnaggar",
  skills: "Skills | Ahmed Elnaggar",
  experience: "Experience | Ahmed Elnaggar",
  tower: "Resume & Tower | Ahmed Elnaggar",
};

export default function App() {
  const currentScene = useSceneStore((state) => state.currentScene);
  const setHasEntered = useSceneStore((state) => state.setHasEntered);
  const setCurrentScene = useSceneStore((state) => state.setCurrentScene);

  const {
    isMobileExperience,
    isMobileDefault,
    isTouchDevice,
    isSmallScreen,
    setModeOverride,
  } = useExperienceMode();

  useEffect(() => {
    document.title = SCENE_TITLES[currentScene] || "Ahmed Elnaggar | Portfolio";
  }, [currentScene]);

  if (isMobileExperience) {
    return (
      <MobilePortfolio
        isSmallTouchPhone={isTouchDevice && isSmallScreen}
        onLaunch3D={() => {
          setCurrentScene("river");
          setHasEntered(false);
          setModeOverride("3d");
        }}
      />
    );
  }

  return (
    <Suspense
      fallback={
        <div
          style={{
            width: "100vw",
            height: "100dvh",
            background: "#020408",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#93c5fd",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: "13px",
            letterSpacing: "1.6px",
            textTransform: "uppercase",
          }}
        >
          Preparing Midnight Cairo…
        </div>
      }
    >
      <DesktopExperience
        showMobileExit={isMobileDefault}
        onExitToMobile={() => {
          setModeOverride("mobile");
        }}
      />
    </Suspense>
  );
}
