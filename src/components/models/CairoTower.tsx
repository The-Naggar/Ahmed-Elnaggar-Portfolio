import { useGLTF } from "@react-three/drei";

const TOWER_PATH = "/3d-models/cairo_tower.glb";

export default function CairoTower() {
  const { scene } = useGLTF(TOWER_PATH);

  return (
    <group position={[0, 0, -400]}>
      {/* Gezira Island Stone Plinth & Brass Promenade Ring */}
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[46, 52, 2.8, 48]} />
        <meshStandardMaterial color="#141820" roughness={0.88} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <cylinderGeometry args={[36, 39, 0.7, 40]} />
        <meshStandardMaterial color="#1d222c" roughness={0.82} metalness={0.12} />
      </mesh>
      {/* Subtle warm brass waterfront cornice ring */}
      <mesh position={[0, 1.12, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[45.6, 0.22, 10, 64]} />
        <meshStandardMaterial
          color="#c89d42"
          emissive="#d99b43"
          emissiveIntensity={1.2}
          roughness={0.35}
          metalness={0.7}
          toneMapped={false}
        />
      </mesh>

      {/* Heroic Cairo Tower Monument */}
      <primitive object={scene} position={[0, 1.2, 0]} scale={[9.5, 9.5, 9.5]} />

      {/* Bounded Architectural Uplighting (lotus deck + shaft + base, zero riverbank wash) */}
      <pointLight
        position={[0, 96, 24]}
        intensity={135}
        color="#ffbe66"
        distance={130}
        decay={1.5}
      />
      <pointLight
        position={[0, 56, 30]}
        intensity={105}
        color="#f59e3d"
        distance={130}
        decay={1.6}
      />
      <pointLight
        position={[0, 16, 34]}
        intensity={85}
        color="#e88d34"
        distance={135}
        decay={1.7}
      />
    </group>
  );
}

useGLTF.preload(TOWER_PATH);
