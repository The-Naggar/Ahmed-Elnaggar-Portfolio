import { useEffect } from "react";
import { useGLTF, useTexture, Stars, Clone } from "@react-three/drei";
import * as THREE from "three";
import ShishWindow from "../components/ShishWindow";
import InfoCard from "../components/InfoCard";
import { EXPERIENCE_DATA } from "../data/portfolioData";
import { calibrateBuildingMaterial } from "../utils/prepareBuilding2";

const BUILDING_PATH = "/3d-models/building_1.glb";
const SIGN_TEXTURE_PATH = "/experience-sign.webp";

export default function ExperienceScene() {
  const { scene } = useGLTF(BUILDING_PATH);

  const signTexture = useTexture(SIGN_TEXTURE_PATH, (texture) => {
    if (Array.isArray(texture)) {
      texture.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
    } else {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  });

  useEffect(() => {
    calibrateBuildingMaterial(scene, 0.74, 0.08, true);
  }, [scene]);

  return (
    <>
      <color attach="background" args={["#02050d"]} />

      <Stars
        radius={200}
        depth={60}
        count={1800}
        factor={3.4}
        saturation={0.35}
        fade
        speed={0.55}
      />

      {/* Nocturnal Architectural Chiaroscuro Rig */}
      <hemisphereLight args={["#36527a", "#1c120a", 0.38]} />
      <directionalLight position={[18, -12, 34]} intensity={2.1} color="#ffb969" />
      <directionalLight position={[-32, 48, 14]} intensity={1.15} color="#a9c6eb" />
      <pointLight
        position={[0, 26, 22]}
        intensity={28}
        distance={95}
        color="#ff9f45"
        decay={1.8}
      />

      {/* 3D Building 1 Facade */}
      <group position={[-18, -27, -8.36]}>
        <group position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Clone object={scene} scale={[0.38, 0.38, 0.38]} />
        </group>
      </group>

      {/* Rooftop Architectural Signboard covering original rooftop billboard completely */}
      <mesh position={[-0.13, 48.5, 30]} rotation={[0, 0, 0]}>
        <planeGeometry args={[22.8, 3.8]} />
        <meshStandardMaterial
          map={signTexture}
          roughness={0.48}
          metalness={0.14}
        />
      </mesh>

      {/* Symmetrical 2x2 Experience Grid */}
      <group name="experience-windows-container">
        {EXPERIENCE_DATA.map((exp) => (
          <ShishWindow
            key={exp.id}
            position={exp.position}
            title={exp.windowTitle}
            width={16}
            height={9}
            scale={0.78}
          >
            <InfoCard title={exp.role} eyebrow={`${exp.org} · ${exp.period}`}>
              <p style={{ margin: "0 0 14px 0" }}>{exp.summary}</p>
              <p
                style={{
                  margin: 0,
                  fontSize: "13.5px",
                  color: "#a69f93",
                  borderTop: "1px solid rgba(201, 169, 110, 0.18)",
                  paddingTop: "12px",
                }}
              >
                <strong style={{ color: "#e5cfa0", fontWeight: 500 }}>
                  {exp.focusLabel}:
                </strong>{" "}
                {exp.focusText}
              </p>
            </InfoCard>
          </ShishWindow>
        ))}
      </group>
    </>
  );
}

useGLTF.preload(BUILDING_PATH);
