import { useEffect, useRef, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const STREETLIGHT_PATH = "/3d-models/streetlights.glb";

// Procedural warm Cairo sodium-vapor asphalt light pool texture (128x128, zero network bytes)
function createSodiumPoolTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    grad.addColorStop(0, "rgba(255, 175, 82, 0.42)");
    grad.addColorStop(0.38, "rgba(225, 128, 42, 0.18)");
    grad.addColorStop(0.72, "rgba(180, 90, 22, 0.05)");
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const NO_RAYCAST = () => null;

export default function Streetlights() {
  const { scene } = useGLTF(STREETLIGHT_PATH);
  const lampCount = 26; // 13 left + 13 right

  const meshes = useMemo(() => {
    const list: { geometry: THREE.BufferGeometry; material: THREE.Material }[] = [];
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.geometry && mesh.material) {
          list.push({
            geometry: mesh.geometry,
            material: Array.isArray(mesh.material) ? mesh.material[0] : mesh.material,
          });
        }
      }
    });
    return list;
  }, [scene]);

  const poolTexture = useMemo(() => createSodiumPoolTexture(), []);

  useEffect(() => {
    return () => {
      poolTexture.dispose();
    };
  }, [poolTexture]);

  const instancedMeshRefs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const bulbInstancedRef = useRef<THREE.InstancedMesh | null>(null);
  const poolInstancedRef = useRef<THREE.InstancedMesh | null>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const bulbDummy = new THREE.Object3D();
    const poolDummy = new THREE.Object3D();
    const lampPositions = Array.from({ length: 13 }).map((_, i) => 300 - i * 60);

    let instanceIdx = 0;

    lampPositions.forEach((z) => {
      // 1. Left Corniche Streetlight
      dummy.position.set(-65, 1, z);
      dummy.rotation.set(0, -Math.PI / 2, 0);
      dummy.scale.set(2, 2, 2);
      dummy.updateMatrix();

      bulbDummy.position.set(-80, 20, z);
      bulbDummy.scale.set(0.55, 0.55, 0.55);
      bulbDummy.updateMatrix();

      poolDummy.position.set(-79, 1.54, z);
      poolDummy.rotation.set(-Math.PI / 2, 0, 0);
      poolDummy.scale.set(26, 26, 1);
      poolDummy.updateMatrix();

      instancedMeshRefs.current.forEach((meshRef) => {
        if (meshRef) meshRef.setMatrixAt(instanceIdx, dummy.matrix);
      });
      if (bulbInstancedRef.current) bulbInstancedRef.current.setMatrixAt(instanceIdx, bulbDummy.matrix);
      if (poolInstancedRef.current) poolInstancedRef.current.setMatrixAt(instanceIdx, poolDummy.matrix);
      instanceIdx++;

      // 2. Right Corniche Streetlight
      dummy.position.set(65, 1, z);
      dummy.rotation.set(0, Math.PI / 2, 0);
      dummy.scale.set(2, 2, 2);
      dummy.updateMatrix();

      bulbDummy.position.set(80, 20, z);
      bulbDummy.scale.set(0.55, 0.55, 0.55);
      bulbDummy.updateMatrix();

      poolDummy.position.set(79, 1.54, z);
      poolDummy.rotation.set(-Math.PI / 2, 0, 0);
      poolDummy.scale.set(26, 26, 1);
      poolDummy.updateMatrix();

      instancedMeshRefs.current.forEach((meshRef) => {
        if (meshRef) meshRef.setMatrixAt(instanceIdx, dummy.matrix);
      });
      if (bulbInstancedRef.current) bulbInstancedRef.current.setMatrixAt(instanceIdx, bulbDummy.matrix);
      if (poolInstancedRef.current) poolInstancedRef.current.setMatrixAt(instanceIdx, poolDummy.matrix);
      instanceIdx++;
    });

    instancedMeshRefs.current.forEach((meshRef) => {
      if (meshRef) meshRef.instanceMatrix.needsUpdate = true;
    });
    if (bulbInstancedRef.current) bulbInstancedRef.current.instanceMatrix.needsUpdate = true;
    if (poolInstancedRef.current) poolInstancedRef.current.instanceMatrix.needsUpdate = true;
  }, [meshes]);

  return (
    <group name="corniche-streetlights-instanced">
      {meshes.map((m, idx) => (
        <instancedMesh
          key={idx}
          ref={(el) => {
            instancedMeshRefs.current[idx] = el;
          }}
          args={[m.geometry, m.material, lampCount]}
          frustumCulled={false}
        />
      ))}

      {/* Calibrated Cairo Sodium-Amber Lamp Bulbs */}
      <instancedMesh
        ref={bulbInstancedRef}
        args={[undefined, undefined, lampCount]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 14, 14]} />
        <meshStandardMaterial
          color="#ffbe6b"
          emissive="#ff9d3b"
          emissiveIntensity={2.4}
          toneMapped={false}
          roughness={0.2}
        />
      </instancedMesh>

      {/* Zero-PointLight Instanced Warm Sodium Asphalt Ground Pools (1 draw call) */}
      <instancedMesh
        ref={poolInstancedRef}
        args={[undefined, undefined, lampCount]}
        frustumCulled={false}
        raycast={NO_RAYCAST}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={poolTexture}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          polygonOffset
          polygonOffsetFactor={-1}
        />
      </instancedMesh>
    </group>
  );
}

useGLTF.preload(STREETLIGHT_PATH);
