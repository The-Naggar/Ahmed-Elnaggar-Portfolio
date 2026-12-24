import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneStore, DOCKS, type DockInfo, type TriggerType } from "../utils/useSceneStore";

// Architectural Corniche Quay Landing + Brass Mooring Bollard + Water Beacon Ring
function DockStation({
  dock,
  isActive,
}: {
  dock: DockInfo;
  isActive: boolean;
}) {
  const buoyRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (buoyRef.current) {
      buoyRef.current.position.y = -0.35 + Math.sin(t * 1.8 + dock.pos[0]) * 0.1;
      buoyRef.current.rotation.z = Math.sin(t * 1.3 + dock.pos[2]) * 0.03;
    }
    if (ringRef.current) {
      const pulse = 1 + Math.sin(t * 2.2 + dock.pos[2]) * (isActive ? 0.14 : 0.06);
      ringRef.current.scale.set(pulse, pulse, 1);
    }
  });

  return (
    <group>
      {/* Stone Quay Landing & Subtle Illuminated Crosswalk Path to Building (for bank docks) */}
      {dock.side !== 0 && (
        <group position={[dock.side * 56.5, 0, dock.pos[2]]}>
          {/* Lower stone mooring steps descending from seawall toward water */}
          <mesh position={[-dock.side * 2.2, 0.4, 0]}>
            <boxGeometry args={[5.5, 2.2, 16]} />
            <meshStandardMaterial color="#1f232c" roughness={0.86} />
          </mesh>
          <mesh position={[-dock.side * 5.2, -0.35, 0]}>
            <boxGeometry args={[4.2, 1.1, 13]} />
            <meshStandardMaterial color="#1a1e26" roughness={0.9} />
          </mesh>
          {/* Twin brass quay entrance lanterns flanking the landing stairs */}
          {[-6.5, 6.5].map((dz) => (
            <group key={dz} position={[-dock.side * 1.2, 2.3, dz]}>
              <mesh position={[0, -0.45, 0]}>
                <cylinderGeometry args={[0.14, 0.18, 1.3, 8]} />
                <meshStandardMaterial color="#8a6b35" roughness={0.4} metalness={0.78} />
              </mesh>
              <mesh position={[0, 0.35, 0]}>
                <cylinderGeometry args={[0.24, 0.2, 0.48, 8]} />
                <meshStandardMaterial
                  color="#ffd594"
                  emissive="#ffaa4c"
                  emissiveIntensity={isActive ? 3.0 : 1.8}
                  toneMapped={false}
                />
              </mesh>
            </group>
          ))}
          {/* Subtle brass stone inlay walkway strip across the Corniche toward the building */}
          <mesh position={[dock.side * 24, 1.55, 0]}>
            <boxGeometry args={[42, 0.05, 5.2]} />
            <meshStandardMaterial
              color="#282b34"
              roughness={0.88}
              emissive="#c9a96e"
              emissiveIntensity={isActive ? 0.16 : 0.04}
            />
          </mesh>
        </group>
      )}

      {/* Water Beacon Ring + Bobbing Mooring Lantern Bollard */}
      <group position={[dock.pos[0], 0, dock.pos[2]]}>
        <mesh
          ref={ringRef}
          position={[0, -0.88, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[3.4, 3.85, 36]} />
          <meshBasicMaterial
            color={isActive ? "#e5cfa0" : "#c89d42"}
            transparent
            opacity={isActive ? 0.62 : 0.24}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <group ref={buoyRef} position={[0, -0.35, 0]}>
          <mesh position={[0, 1.0, 0]}>
            <cylinderGeometry args={[0.52, 0.72, 2.0, 14]} />
            <meshStandardMaterial color="#11161f" roughness={0.78} metalness={0.35} />
          </mesh>
          <mesh position={[0, 2.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.56, 0.06, 10, 24]} />
            <meshStandardMaterial color="#c89d42" roughness={0.36} metalness={0.82} />
          </mesh>
          <mesh position={[0, 2.48, 0]}>
            <cylinderGeometry args={[0.26, 0.22, 0.56, 12]} />
            <meshStandardMaterial
              color="#ffd796"
              emissive="#ffaa4c"
              emissiveIntensity={isActive ? 3.2 : 2.1}
              toneMapped={false}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 2.9, 0]}>
            <coneGeometry args={[0.42, 0.34, 8]} />
            <meshStandardMaterial color="#a88446" roughness={0.38} metalness={0.82} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function DockTriggers() {
  const boatRef = useRef<THREE.Object3D | null>(null);
  const activeTrigger = useSceneStore((state) => state.activeTrigger);

  useFrame((state) => {
    if (useSceneStore.getState().dockingTarget) return;

    if (!boatRef.current) {
      boatRef.current = state.scene.getObjectByName("player-boat") || null;
    }
    if (!boatRef.current) return;

    const bx = boatRef.current.position.x;
    const bz = boatRef.current.position.z;

    let matchedTrigger: TriggerType = null;

    for (let i = 0; i < DOCKS.length; i++) {
      const dock = DOCKS[i];
      const dist = Math.hypot(bx - dock.pos[0], bz - dock.pos[2]);
      if (dist <= dock.radius) {
        matchedTrigger = dock.id;
        break;
      }
    }

    const currentActive = useSceneStore.getState().activeTrigger;
    if (currentActive !== matchedTrigger) {
      useSceneStore.getState().setActiveTrigger(matchedTrigger);
    }
  });

  return (
    <group name="dock-triggers">
      {DOCKS.map((dock) => (
        <DockStation
          key={dock.id}
          dock={dock}
          isActive={activeTrigger === dock.id}
        />
      ))}
    </group>
  );
}
