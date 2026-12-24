import { Suspense } from "react";
import {
  EffectComposer,
  Bloom,
  ToneMapping,
  Vignette,
} from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import Environment from "./Environment";
import Moon from "./models/Moon";
import CairoTower from "./models/CairoTower";
import NileBoat from "./models/NileBoat";
import Streetlights from "./models/Streetlights";
import Traffic from "./models/Traffic";
import Buildings from "./models/Buildings";
import Trees from "./models/Trees";
import DockTriggers from "./DockTriggers";
import { useSceneStore } from "../utils/useSceneStore";

export default function Scene() {
  const perfFactor = useSceneStore((state) => state.perfFactor);

  return (
    <>
      <Suspense fallback={null}>
        <Environment />
      </Suspense>

      <Suspense fallback={null}>
        <Moon />
      </Suspense>

      <Suspense fallback={null}>
        <CairoTower />
      </Suspense>

      <Suspense fallback={null}>
        <NileBoat />
      </Suspense>

      <Suspense fallback={null}>
        <DockTriggers />
      </Suspense>

      <Suspense fallback={null}>
        <Streetlights />
      </Suspense>

      <Suspense fallback={null}>
        <Traffic />
      </Suspense>

      <Suspense fallback={null}>
        <Buildings />
      </Suspense>

      <Suspense fallback={null}>
        <Trees />
      </Suspense>

      {/* Single merged EffectPass: selective HDR bloom -> AgX filmic tone mapping -> optical vignette */}
      <EffectComposer enableNormalPass={false} multisampling={0}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          luminanceSmoothing={0.22}
          intensity={0.65 * perfFactor}
          radius={0.68}
        />
        <ToneMapping mode={ToneMappingMode.AGX} />
        <Vignette eskil={false} offset={0.28} darkness={0.48} />
      </EffectComposer>
    </>
  );
}
