import { useEffect, useState } from "react";
import { useSceneStore } from "./useSceneStore";

export interface DeviceCapability {
  isMobileDefault: boolean;
  isTouchDevice: boolean;
  isSmallScreen: boolean;
  viewportWidth: number;
}

function detectCapabilities(): DeviceCapability {
  if (typeof window === "undefined") {
    return {
      isMobileDefault: false,
      isTouchDevice: false,
      isSmallScreen: false,
      viewportWidth: 1440,
    };
  }

  const width = window.innerWidth;
  const hasCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const cannotHover = window.matchMedia("(hover: none)").matches;
  const isIPadOS =
    /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;

  const isTouchDevice = (hasCoarsePointer && cannotHover) || isIPadOS;
  const isSmallScreen = width < 768;

  // Desktop narrow window >= 768px with fine pointer/hover stays in 3D;
  // touch devices (phones & iPads) and narrow viewports (< 768px) default to Mobile Edition.
  const isMobileDefault = isTouchDevice || isSmallScreen;

  return {
    isMobileDefault,
    isTouchDevice,
    isSmallScreen,
    viewportWidth: width,
  };
}

export function useExperienceMode() {
  const modeOverride = useSceneStore((s) => s.modeOverride);
  const setModeOverride = useSceneStore((s) => s.setModeOverride);
  const [caps, setCaps] = useState<DeviceCapability>(() => detectCapabilities());

  useEffect(() => {
    const update = () => setCaps(detectCapabilities());

    const mqlPointer = window.matchMedia("(pointer: coarse)");
    const mqlHover = window.matchMedia("(hover: none)");

    window.addEventListener("resize", update);
    mqlPointer.addEventListener("change", update);
    mqlHover.addEventListener("change", update);

    return () => {
      window.removeEventListener("resize", update);
      mqlPointer.removeEventListener("change", update);
      mqlHover.removeEventListener("change", update);
    };
  }, []);

  const isMobileExperience =
    modeOverride === "mobile"
      ? true
      : modeOverride === "3d"
        ? false
        : caps.isMobileDefault;

  return {
    ...caps,
    modeOverride,
    setModeOverride,
    isMobileExperience,
  };
}
