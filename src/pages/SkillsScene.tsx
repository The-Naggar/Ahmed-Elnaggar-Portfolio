import { useEffect } from "react";
import { useGLTF, useTexture, Stars, Clone } from "@react-three/drei";
import * as THREE from "three";
import ShishWindow from "../components/ShishWindow";
import InfoCard from "../components/InfoCard";
import { SKILLS_DATA } from "../data/portfolioData";
import { prepareBuilding2Scene } from "../utils/prepareBuilding2";

const BUILDING_2_PATH = "/3d-models/building_2.glb";
const SIGN_TEXTURE_PATH = "/skills-sign.webp";

export default function SkillsScene() {
  const { scene } = useGLTF(BUILDING_2_PATH);

  const signTexture = useTexture(SIGN_TEXTURE_PATH, (texture) => {
    if (Array.isArray(texture)) {
      texture.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
    } else {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  });

  useEffect(() => {
    prepareBuilding2Scene(scene);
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

      {/* 3D Building 2 Facade */}
      <group position={[-20, 14, -3.5]}>
        <group rotation={[0, -Math.PI / 2, 0]}>
          <Clone object={scene} scale={[19, 19, 19]} />
        </group>
      </group>

      {/* Flush Roof Signboard */}
      <mesh position={[0, 52.0, 15.16]}>
        <planeGeometry args={[36, 4.6]} />
        <meshStandardMaterial
          map={signTexture}
          roughness={0.55}
          metalness={0.12}
        />
      </mesh>

      {/* Symmetrical 4-Pillar Skills Grid */}
      <group name="skills-windows-container">
        {SKILLS_DATA.map((pillar) => (
          <ShishWindow
            key={pillar.id}
            position={pillar.position}
            title={pillar.windowTitle}
            width={16}
            height={9}
            scale={0.78}
          >
            <InfoCard title={pillar.title} eyebrow={pillar.subtitle}>
              <p style={{ margin: "0 0 16px 0" }}>{pillar.description}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                {pillar.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: "4px 11px",
                      background: "rgba(201, 169, 110, 0.06)",
                      border: "1px solid rgba(201, 169, 110, 0.26)",
                      borderRadius: "2px",
                      fontSize: "12.5px",
                      fontWeight: 500,
                      color: "#e5cfa0",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </InfoCard>
          </ShishWindow>
        ))}
      </group>
    </>
  );
}

useGLTF.preload(BUILDING_2_PATH);
