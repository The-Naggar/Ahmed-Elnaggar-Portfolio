import { useGLTF, Clone } from "@react-three/drei";
import { useEffect, useMemo } from "react";
import * as THREE from "three";
import {
  prepareBuilding2Scene,
  calibrateBuildingMaterial,
} from "../../utils/prepareBuilding2";

const BUILDING_1_PATH = "/3d-models/building_1.glb";
const BUILDING_2_PATH = "/3d-models/building_2.glb";

// Unified Nocturnal Cairo Architectural Brass & Obsidian/Deep-Teal Plaque
function createSignTexture(
  prefix: string,
  title: string,
  num: string,
  crestColor: string
): THREE.CanvasTexture {
  const width = 1200;
  const height = 220;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#06090f";
  ctx.fillRect(0, 0, width, height);

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#091318");
  grad.addColorStop(0.5, "#112126");
  grad.addColorStop(1, "#091318");
  ctx.fillStyle = grad;
  ctx.fillRect(8, 8, width - 16, height - 16);

  ctx.strokeStyle = "rgba(201, 169, 110, 0.72)";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(14, 14, width - 28, height - 28);
  ctx.strokeStyle = "rgba(201, 169, 110, 0.25)";
  ctx.lineWidth = 1.2;
  ctx.strokeRect(22, 22, width - 44, height - 44);

  ctx.fillStyle = crestColor;
  ctx.beginPath();
  ctx.arc(54, height / 2, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;

  ctx.font = "italic 500 30px 'Cormorant Garamond', Georgia, serif";
  ctx.fillStyle = "#c9a96e";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(prefix, 84, 42);

  ctx.font = "600 84px 'Cormorant Garamond', Georgia, serif";
  ctx.fillStyle = "#f2ece1";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(title, 178, height / 2 + 6);

  ctx.font = "italic 500 78px 'Cormorant Garamond', Georgia, serif";
  ctx.fillStyle = "#c9a96e";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillText(num, width - 52, height / 2 + 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

interface LabeledBuildingProps {
  modelScene: THREE.Object3D;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  signTexture: THREE.CanvasTexture;
  signLocalPos: [number, number, number];
  signLocalRot: [number, number, number];
  signSize: [number, number];
  uplightWorldPos: [number, number, number];
}

function LabeledBuilding({
  modelScene,
  position,
  rotation,
  scale,
  signTexture,
  signLocalPos,
  signLocalRot,
  signSize,
  uplightWorldPos,
}: LabeledBuildingProps) {
  return (
    <group>
      <group position={position} rotation={rotation}>
        <Clone object={modelScene} scale={scale} />
        <mesh position={signLocalPos} rotation={signLocalRot}>
          <planeGeometry args={signSize} />
          <meshStandardMaterial
            map={signTexture}
            emissiveMap={signTexture}
            emissive="#efe6d5"
            emissiveIntensity={1.1}
            roughness={0.4}
            metalness={0.15}
          />
        </mesh>
      </group>

      <pointLight
        position={uplightWorldPos}
        intensity={24}
        distance={78}
        decay={1.8}
        color="#ffb463"
      />
    </group>
  );
}

export default function Buildings() {
  const b1 = useGLTF(BUILDING_1_PATH);
  const b2 = useGLTF(BUILDING_2_PATH);

  const overviewSign = useMemo(
    () => createSignTexture("THE", "OVERVIEW", "01", "#8fb3c9"),
    []
  );
  const projectsSign = useMemo(
    () => createSignTexture("THE", "PROJECTS", "02", "#d99b4e"),
    []
  );
  const skillsSign = useMemo(
    () => createSignTexture("THE", "SKILLS", "03", "#7da68d"),
    []
  );
  const experienceSign = useMemo(
    () => createSignTexture("THE", "EXPERIENCE", "04", "#c88a55"),
    []
  );

  useEffect(() => {
    return () => {
      overviewSign.dispose();
      projectsSign.dispose();
      skillsSign.dispose();
      experienceSign.dispose();
    };
  }, [overviewSign, projectsSign, skillsSign, experienceSign]);

  useEffect(() => {
    calibrateBuildingMaterial(b1.scene, 0.74, 0.08);
    prepareBuilding2Scene(b2.scene);
    calibrateBuildingMaterial(b2.scene, 0.74, 0.08);
  }, [b1, b2]);

  return (
    <group>
      {/* 01 OVERVIEW — Left Bank (Z = +85): sign anchored flush over building_1's native billboard */}
      <LabeledBuilding
        modelScene={b1.scene}
        position={[-152, 0.5, 85]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[0.42, 0.42, 0.42]}
        signTexture={overviewSign}
        signLocalPos={[24.4, 88.4, -19.9]}
        signLocalRot={[0, Math.PI / 2, 0]}
        signSize={[41.5, 7.8]}
        uplightWorldPos={[-112, 16, 85]}
      />

      {/* 02 PROJECTS — Right Bank (Z = -35): sign seated flush on building_2 parapet */}
      <LabeledBuilding
        modelScene={b2.scene}
        position={[136, -8, -35]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[28, 28, 28]}
        signTexture={projectsSign}
        signLocalPos={[16, 61.5, -32]}
        signLocalRot={[0, Math.PI / 2, 0]}
        signSize={[58, 8.2]}
        uplightWorldPos={[108, 16, -35]}
      />

      {/* 03 SKILLS — Left Bank (Z = -160): sign seated flush on building_2 parapet, well below Moon */}
      <LabeledBuilding
        modelScene={b2.scene}
        position={[-136, -8, -160]}
        rotation={[0, Math.PI / 2, 0]}
        scale={[28, 28, 28]}
        signTexture={skillsSign}
        signLocalPos={[-50, 61.5, -32]}
        signLocalRot={[0, -Math.PI / 2, 0]}
        signSize={[58, 8.2]}
        uplightWorldPos={[-108, 16, -160]}
      />

      {/* 04 EXPERIENCE — Right Bank (Z = -280): sign anchored flush over building_1's native billboard */}
      <LabeledBuilding
        modelScene={b1.scene}
        position={[150, 0.5, -280]}
        rotation={[0, -Math.PI / 2, 0]}
        scale={[0.46, 0.46, 0.46]}
        signTexture={experienceSign}
        signLocalPos={[26.8, 97.6, -21.8]}
        signLocalRot={[0, Math.PI / 2, 0]}
        signSize={[45.5, 8.6]}
        uplightWorldPos={[112, 16, -280]}
      />
    </group>
  );
}

useGLTF.preload(BUILDING_1_PATH);
useGLTF.preload(BUILDING_2_PATH);
