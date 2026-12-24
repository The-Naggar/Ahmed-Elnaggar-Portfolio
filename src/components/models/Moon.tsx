import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MOON_POSITION, MOON_RADIUS } from "../../utils/sceneConstants";

const NASA_COLOR_PATH = "/textures/nasa_moon_color.webp";
const NASA_BUMP_PATH = "/textures/nasa_moon_bump.webp";

// Three.js SphereGeometry places equirectangular u=0.5 (NASA 0 deg Prime Meridian, Near Side) on +X.
// Rotating by -PI/2 aims +X down +Z (facing the boat with Mare Imbrium left, Mare Crisium right, Tycho bottom).
// Adding yaw toward the Nile centerline (x=0, z=180) keeps the Near Side facing the boat straight-on.
const AIM_YAW = Math.atan2(0 - MOON_POSITION[0], 180 - MOON_POSITION[2]);
const BASE_ROT_Y = -Math.PI / 2 + AIM_YAW;
const BASE_ROT_Z = -0.1;

function createGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 22, 128, 128, 128);
    gradient.addColorStop(0, "rgba(255, 244, 220, 0.92)");
    gradient.addColorStop(0.28, "rgba(216, 230, 248, 0.48)");
    gradient.addColorStop(0.58, "rgba(138, 180, 232, 0.14)");
    gradient.addColorStop(1, "rgba(5, 12, 28, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Moon() {
  const [colorMap, bumpMap] = useTexture(
    [NASA_COLOR_PATH, NASA_BUMP_PATH],
    (textures) => {
      const [col, bmp] = textures as THREE.Texture[];
      if (col) {
        col.colorSpace = THREE.SRGBColorSpace;
        col.anisotropy = 8;
      }
      if (bmp) {
        bmp.anisotropy = 4;
      }
    }
  );

  const sphereRef = useRef<THREE.Mesh>(null);
  const glowTexture = useMemo(() => createGlowTexture(), []);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
    };
  }, [glowTexture]);

  // Tidally locked to face the boat just as the Moon faces Earth (tiny realistic libration breath)
  useFrame((state) => {
    if (sphereRef.current) {
      const t = state.clock.getElapsedTime();
      sphereRef.current.rotation.y = BASE_ROT_Y + Math.sin(t * 0.18) * 0.018;
      sphereRef.current.rotation.x = Math.cos(t * 0.14) * 0.01;
    }
  });

  return (
    <group position={MOON_POSITION}>
      {/* Authentic NASA LRO/LOLA Tidally-Locked Earth-Facing Lunar Sphere */}
      <mesh ref={sphereRef} rotation={[0, BASE_ROT_Y, BASE_ROT_Z]}>
        <sphereGeometry args={[MOON_RADIUS, 64, 64]} />
        <meshStandardMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={1.6}
          emissive="#e8e2d5"
          emissiveMap={colorMap}
          emissiveIntensity={0.45}
          roughness={0.94}
          metalness={0.02}
          fog={false}
        />
      </mesh>

      {/* Concentric Inner Lunar Corona */}
      <mesh position={[0, 0, -4]}>
        <planeGeometry args={[MOON_RADIUS * 2.9, MOON_RADIUS * 2.9]} />
        <meshBasicMaterial
          transparent
          opacity={0.24}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fog={false}
          map={glowTexture}
        />
      </mesh>

      {/* Wider Midnight Atmospheric Haze */}
      <mesh position={[0, 0, -8]}>
        <planeGeometry args={[MOON_RADIUS * 5.2, MOON_RADIUS * 5.2]} />
        <meshBasicMaterial
          transparent
          opacity={0.09}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          fog={false}
          map={glowTexture}
        />
      </mesh>
    </group>
  );
}

useTexture.preload(NASA_COLOR_PATH);
useTexture.preload(NASA_BUMP_PATH);
