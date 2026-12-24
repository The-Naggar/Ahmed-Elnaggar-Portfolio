import { useMemo, useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const TREES_PATH = "/3d-models/trees_low_poly.glb";

interface TreeTransform {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
}

const DESTINATION_PLAZAS = [
  { side: -1, z: 85 },   // 01 Overview (Left)
  { side: 1, z: -35 },   // 02 Projects (Right)
  { side: -1, z: -160 }, // 03 Skills (Left)
  { side: 1, z: -280 },  // 04 Experience (Right)
];

function isInsidePlazaOpening(side: -1 | 1, z: number): boolean {
  return DESTINATION_PLAZAS.some(
    (p) => p.side === side && Math.abs(z - p.z) < 30
  );
}

export default function Trees() {
  const { scene } = useGLTF(TREES_PATH);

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

  const treeTransforms = useMemo<TreeTransform[]>(() => {
    const list: TreeTransform[] = [];

    // 1. Avenue trees along both banks, clearing +-30u in front of each destination facade
    const zStart = 260;
    const zEnd = -380;
    const spacing = 34;
    const count = Math.floor((zStart - zEnd) / spacing) + 1;

    for (let i = 0; i < count; i++) {
      const z = zStart - i * spacing;
      const seed = (i * 9301 + 49297) % 233280;
      const rnd = seed / 233280;
      const scaleBase = 0.24 + rnd * 0.07;
      const yaw = rnd * Math.PI * 2;

      if (!isInsidePlazaOpening(-1, z)) {
        list.push({
          position: [-112 - (rnd > 0.5 ? 3 : 0), 0.5, z + (rnd - 0.5) * 5],
          rotation: [-Math.PI / 2, 0, yaw],
          scale: [scaleBase, scaleBase, scaleBase],
        });
      }

      if (!isInsidePlazaOpening(1, z)) {
        const rightYaw = (yaw + 1.6) % (Math.PI * 2);
        list.push({
          position: [112 + (rnd > 0.5 ? 3 : 0), 0.5, z + (0.5 - rnd) * 5],
          rotation: [-Math.PI / 2, 0, rightYaw],
          scale: [scaleBase * 0.95, scaleBase * 0.95, scaleBase * 0.95],
        });
      }
    }

    // 2. Symmetrical framing trees flanking each destination plaza at z +- 32
    DESTINATION_PLAZAS.forEach(({ side, z }, idx) => {
      const flankX = side * 114;
      list.push({
        position: [flankX, 0.5, z - 32],
        rotation: [-Math.PI / 2, 0, idx * 1.3],
        scale: [0.27, 0.27, 0.27],
      });
      list.push({
        position: [flankX, 0.5, z + 32],
        rotation: [-Math.PI / 2, 0, idx * 2.1 + 0.8],
        scale: [0.26, 0.26, 0.26],
      });
    });

    return list;
  }, []);

  const totalTrees = treeTransforms.length;
  const instancedMeshRefs = useRef<(THREE.InstancedMesh | null)[]>([]);

  useEffect(() => {
    const dummy = new THREE.Object3D();

    treeTransforms.forEach((t, i) => {
      dummy.position.set(...t.position);
      dummy.rotation.set(...t.rotation);
      dummy.scale.set(...t.scale);
      dummy.updateMatrix();

      instancedMeshRefs.current.forEach((meshRef) => {
        if (meshRef) meshRef.setMatrixAt(i, dummy.matrix);
      });
    });

    instancedMeshRefs.current.forEach((meshRef) => {
      if (meshRef) meshRef.instanceMatrix.needsUpdate = true;
    });
  }, [treeTransforms, meshes]);

  return (
    <group name="landscaping-trees-instanced">
      {meshes.map((m, idx) => (
        <instancedMesh
          key={idx}
          ref={(el) => {
            instancedMeshRefs.current[idx] = el;
          }}
          args={[m.geometry, m.material, totalTrees]}
          frustumCulled={false}
        />
      ))}
    </group>
  );
}

useGLTF.preload(TREES_PATH);
