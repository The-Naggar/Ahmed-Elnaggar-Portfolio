import { create } from "zustand";
import type { DestinationId } from "../data/portfolioData";

export type SceneType = "river" | DestinationId;
export type TriggerType = DestinationId | null;
export type ExperienceModeOverride = "auto" | "mobile" | "3d";

export interface DockInfo {
  id: DestinationId;
  title: string;
  pos: [number, number, number];
  radius: number;
  side: -1 | 0 | 1;
  buildingPos: [number, number, number];
}

export const DOCKS: DockInfo[] = [
  // 1. OVERVIEW (Left Bank: Building at X=-152, Z=+85)
  { id: "overview", title: "01 · The Overview", pos: [-38, 0, 85], radius: 22, side: -1, buildingPos: [-122, 1.5, 85] },
  // 2. PROJECTS (Right Bank: Building at X=+136, Z=-35)
  { id: "projects", title: "02 · The Projects", pos: [38, 0, -35], radius: 22, side: 1, buildingPos: [116, 1.5, -35] },
  // 3. SKILLS (Left Bank: Building at X=-136, Z=-160)
  { id: "skills", title: "03 · The Skills", pos: [-38, 0, -160], radius: 22, side: -1, buildingPos: [-116, 1.5, -160] },
  // 4. EXPERIENCE (Right Bank: Building at X=+150, Z=-280)
  { id: "experience", title: "04 · The Experience", pos: [38, 0, -280], radius: 22, side: 1, buildingPos: [122, 1.5, -280] },
  // 5. TOWER / RESUME (Gezira Island Waterfront: Tower at X=0, Z=-400, plinth radius 52)
  { id: "tower", title: "05 · The Resume", pos: [0, 0, -334], radius: 22, side: 0, buildingPos: [0, 1.5, -384] },
];

export interface BoatTransform {
  position: [number, number, number];
  rotationY: number;
}

interface SceneState {
  hasEntered: boolean;
  soundEnabled: boolean;
  modeOverride: ExperienceModeOverride;
  currentScene: SceneType;
  dockingTarget: DestinationId | null;
  activeTrigger: TriggerType;
  perfFactor: number;
  savedBoatTransform: BoatTransform;
  hasSeenOnboarding: boolean;
  isMapOpen: boolean;
  setHasEntered: (entered: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setModeOverride: (mode: ExperienceModeOverride) => void;
  setCurrentScene: (scene: SceneType) => void;
  setDockingTarget: (target: DestinationId | null) => void;
  setActiveTrigger: (trigger: TriggerType) => void;
  setPerfFactor: (factor: number) => void;
  setBoatTransform: (transform: BoatTransform) => void;
  setHasSeenOnboarding: (seen: boolean) => void;
  setMapOpen: (isOpen: boolean) => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  hasEntered: false,
  soundEnabled: false,
  modeOverride: "auto",
  currentScene: "river",
  dockingTarget: null,
  activeTrigger: null,
  perfFactor: 1,
  savedBoatTransform: { position: [0, 3.1, 240], rotationY: 0 },
  hasSeenOnboarding: false,
  isMapOpen: false,
  setHasEntered: (entered) => set({ hasEntered: entered }),
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  setModeOverride: (mode) => set({ modeOverride: mode }),
  setCurrentScene: (scene) => set({ currentScene: scene }),
  setDockingTarget: (target) => set({ dockingTarget: target }),
  setActiveTrigger: (trigger) => set({ activeTrigger: trigger }),
  setPerfFactor: (factor) => set({ perfFactor: factor }),
  setBoatTransform: (transform) => set({ savedBoatTransform: transform }),
  setHasSeenOnboarding: (seen) => set({ hasSeenOnboarding: seen }),
  setMapOpen: (isOpen) => set({ isMapOpen: isOpen }),
}));
