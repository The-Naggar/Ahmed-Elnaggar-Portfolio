import { useState, useEffect } from "react";
import {
  useTexture,
  useGLTF,
  Clone,
  Float,
  Text,
  Stars,
  Sparkles,
} from "@react-three/drei";
import { useSpring, a } from "@react-spring/three";
import * as THREE from "three";
import { RESUME_DATA } from "../data/portfolioData";

const TOWER_PATH = "/3d-models/cairo_tower.glb";

export default function TowerScene() {
  const { scene: towerScene } = useGLTF(TOWER_PATH);
  const cvTexture = useTexture(RESUME_DATA.previewPath, (texture) => {
    if (Array.isArray(texture)) {
      texture.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
    } else {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  });

  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered]);

  const { scale } = useSpring({
    scale: hovered ? 1.24 : 1.18,
    config: { mass: 1, tension: 150, friction: 15 },
  });

  const handleCVClick = () => {
    window.open(RESUME_DATA.driveUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <color attach="background" args={["#02050d"]} />
      <fog attach="fog" args={["#02050d", 65, 195]} />

      <Stars
        radius={240}
        depth={80}
        count={2200}
        factor={4.6}
        saturation={0.35}
        fade
        speed={0.65}
      />
      <Sparkles
        count={75}
        scale={[56, 42, 32]}
        size={4.5}
        speed={0.45}
        opacity={0.5}
        color="#d8e6f8"
        position={[0, 41, 5]}
      />

      {/* Museum Gallery Lighting + Lunar Rim */}
      <hemisphereLight args={["#36527a", "#18100a", 0.42]} />
      <directionalLight position={[16, 48, 34]} intensity={1.95} color="#ffd08a" />
      <directionalLight position={[-28, 38, 8]} intensity={1.1} color="#8fb2de" />
      <pointLight
        position={[0, 32, -18]}
        intensity={48}
        distance={95}
        color="#e89a42"
        decay={1.7}
      />

      {/* Silhouetted Cairo Tower Lotus Crown in Atmospheric Midground */}
      <group position={[0, -74, -40]}>
        <Clone object={towerScene} scale={[6.8, 6.8, 6.8]} />
      </group>

      {/* Subtle Circular Brass Observatory Deck Ring */}
      <mesh position={[0, 26.8, 12]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[12.5, 0.08, 10, 64]} />
        <meshStandardMaterial
          color="#c9a96e"
          roughness={0.32}
          metalness={0.82}
        />
      </mesh>
      <mesh position={[0, 26.8, 12]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[15.2, 0.04, 8, 64]} />
        <meshStandardMaterial
          color="#8a6f3f"
          roughness={0.45}
          metalness={0.75}
        />
      </mesh>

      {/* Enshrined Floating Curriculum Vitae Artifact */}
      <Float
        position={[0, 41.2, 14]}
        speed={1.5}
        rotationIntensity={0.08}
        floatIntensity={0.55}
        floatingRange={[-0.3, 0.3]}
      >
        <a.group
          scale={scale}
          onPointerEnter={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerLeave={(e) => {
            e.stopPropagation();
            setHovered(false);
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleCVClick();
          }}
        >
          {/* Obsidian Plinth Plate */}
          <mesh position={[0, 0, -0.15]}>
            <boxGeometry args={[14.4, 19.0, 0.36]} />
            <meshStandardMaterial
              color={hovered ? "#121926" : "#0b0f18"}
              roughness={0.68}
              metalness={0.22}
            />
          </mesh>

          {/* Aged Brass Filigree Frame */}
          <mesh position={[0, 0, -0.02]}>
            <boxGeometry args={[13.95, 18.55, 0.38]} />
            <meshStandardMaterial
              color="#c9a96e"
              roughness={0.28}
              metalness={0.78}
            />
          </mesh>

          {/* Archival CV Parchment Plane */}
          <mesh position={[0, 0, 0.22]}>
            <planeGeometry args={[13.4, 18.0]} />
            <meshStandardMaterial
              map={cvTexture}
              roughness={0.65}
              metalness={0.04}
            />
          </mesh>

          {/* Clean Callout without programmer brackets */}
          <Text
            position={[0, -11.0, 0.4]}
            anchorX="center"
            anchorY="middle"
            color={hovered ? "#e5cfa0" : "#c9a96e"}
            fontSize={0.92}
            letterSpacing={0.18}
            outlineColor="#02050d"
            outlineWidth={0.03}
          >
            VIEW FULL CURRICULUM VITAE  ↗
          </Text>
        </a.group>
      </Float>
    </>
  );
}

useGLTF.preload(TOWER_PATH);
