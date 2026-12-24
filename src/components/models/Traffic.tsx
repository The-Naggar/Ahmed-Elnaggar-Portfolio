import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const RED_CAR_PATH = "/3d-models/redCar.glb";
const PURPLE_CAR_PATH = "/3d-models/purpleCar.glb";

interface CarData {
  id: number;
  x: number;
  initialZ: number;
  speed: number;
  direction: 1 | -1;
  rotationY: number;
  modelType: "red" | "purple";
  scale: [number, number, number];
}

// Calibrated realistic sedan proportions from exact GLB bounding boxes:
// redCar raw (4.84w x 1.67h x 4.90l) * [1.12, 2.0, 2.1] -> 5.4w x 3.3h x 10.3l
// purpleCar raw (1.80w x 1.10h x 3.67l) * [2.8, 2.8, 2.8] -> 5.0w x 3.1h x 10.3l
function generateCars(): CarData[] {
  const cars: CarData[] = [];
  let idCounter = 1;
  const totalPerHighway = 7;
  const roadSpan = 720;
  const spacing = roadSpan / totalPerHighway;

  // Left Highway (Southbound towards +Z)
  for (let i = 0; i < totalPerHighway; i++) {
    const isRed = i % 2 === 0;
    cars.push({
      id: idCounter++,
      x: isRed ? -70 : -90,
      initialZ: -440 + i * spacing,
      speed: isRed ? 34 : 44,
      direction: -1,
      rotationY: Math.PI,
      modelType: isRed ? "red" : "purple",
      scale: isRed ? [1.12, 2.0, 2.1] : [2.8, 2.8, 2.8],
    });
  }

  // Right Highway (Northbound towards -Z)
  for (let i = 0; i < totalPerHighway; i++) {
    const isRed = i % 2 === 0;
    cars.push({
      id: idCounter++,
      x: isRed ? 70 : 90,
      initialZ: 280 - i * spacing,
      speed: isRed ? 34 : 44,
      direction: 1,
      rotationY: 0,
      modelType: isRed ? "red" : "purple",
      scale: isRed ? [1.12, 2.0, 2.1] : [2.8, 2.8, 2.8],
    });
  }

  return cars;
}

const STATIC_CARS = generateCars();
const _carDummy = new THREE.Object3D();
const _lightDummy = new THREE.Object3D();

export default function Traffic() {
  const redCarData = useGLTF(RED_CAR_PATH);
  const purpleCarData = useGLTF(PURPLE_CAR_PATH);

  const carList = useMemo(() => STATIC_CARS, []);
  const redCars = useMemo(() => carList.filter((c) => c.modelType === "red"), [carList]);
  const purpleCars = useMemo(() => carList.filter((c) => c.modelType === "purple"), [carList]);

  const carZPositions = useRef<number[]>(STATIC_CARS.map((c) => c.initialZ));

  const redMeshes = useMemo(() => {
    const list: { geometry: THREE.BufferGeometry; material: THREE.Material }[] = [];
    redCarData.scene.traverse((child) => {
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
  }, [redCarData]);

  const purpleMeshes = useMemo(() => {
    const list: { geometry: THREE.BufferGeometry; material: THREE.Material }[] = [];
    purpleCarData.scene.traverse((child) => {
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
  }, [purpleCarData]);

  const redInstancedRefs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const purpleInstancedRefs = useRef<(THREE.InstancedMesh | null)[]>([]);
  const headlightsRef = useRef<THREE.InstancedMesh | null>(null);
  const taillightsRef = useRef<THREE.InstancedMesh | null>(null);

  useEffect(() => {
    const calibrateFleet = (scene: THREE.Object3D, tintHex: string) => {
      const tint = new THREE.Color(tintHex);
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          const mat = (
            Array.isArray(mesh.material) ? mesh.material[0] : mesh.material
          ) as THREE.MeshStandardMaterial | undefined;
          if (mat && "metalness" in mat) {
            mat.color.lerp(tint, 0.65);
            mat.metalness = 0.45;
            mat.roughness = 0.32;
          }
        }
      });
    };
    calibrateFleet(redCarData.scene, "#261519");
    calibrateFleet(purpleCarData.scene, "#141923");
  }, [redCarData, purpleCarData]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    let redIdx = 0;
    let purpleIdx = 0;
    let lightIdx = 0;

    carList.forEach((car, i) => {
      if (car.direction === 1) {
        carZPositions.current[i] -= car.speed * dt;
        if (carZPositions.current[i] < -440) carZPositions.current[i] = 280;
      } else {
        carZPositions.current[i] += car.speed * dt;
        if (carZPositions.current[i] > 280) carZPositions.current[i] = -440;
      }

      const currentZ = carZPositions.current[i];
      // Wheels planted cleanly on road top Y = 1.50
      const posY = car.modelType === "purple" ? 2.95 : 1.96;
      const lightPosY = car.modelType === "purple" ? 3.25 : 2.55;

      _carDummy.position.set(car.x, posY, currentZ);
      _carDummy.rotation.set(0, car.rotationY + Math.PI, 0);
      _carDummy.scale.set(...car.scale);
      _carDummy.updateMatrix();

      if (car.modelType === "red") {
        redInstancedRefs.current.forEach((mesh) => {
          if (mesh) mesh.setMatrixAt(redIdx, _carDummy.matrix);
        });
        redIdx++;
      } else {
        purpleInstancedRefs.current.forEach((mesh) => {
          if (mesh) mesh.setMatrixAt(purpleIdx, _carDummy.matrix);
        });
        purpleIdx++;
      }

      const heading = car.rotationY;
      const forwardZ = heading === 0 ? -1 : 1;

      [-1.15, 1.15].forEach((offsetSide) => {
        const lightX = car.x + (heading === 0 ? offsetSide : -offsetSide);

        // Front Headlights (+forwardZ)
        _lightDummy.position.set(lightX, lightPosY, currentZ + forwardZ * 4.8);
        _lightDummy.scale.set(0.28, 0.22, 0.28);
        _lightDummy.updateMatrix();
        if (headlightsRef.current) {
          headlightsRef.current.setMatrixAt(lightIdx, _lightDummy.matrix);
        }

        // Rear Taillights (-forwardZ)
        _lightDummy.position.set(lightX, lightPosY, currentZ - forwardZ * 4.8);
        _lightDummy.scale.set(0.26, 0.2, 0.26);
        _lightDummy.updateMatrix();
        if (taillightsRef.current) {
          taillightsRef.current.setMatrixAt(lightIdx, _lightDummy.matrix);
        }

        lightIdx++;
      });
    });

    redInstancedRefs.current.forEach((mesh) => {
      if (mesh) mesh.instanceMatrix.needsUpdate = true;
    });
    purpleInstancedRefs.current.forEach((mesh) => {
      if (mesh) mesh.instanceMatrix.needsUpdate = true;
    });
    if (headlightsRef.current) headlightsRef.current.instanceMatrix.needsUpdate = true;
    if (taillightsRef.current) taillightsRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group name="highway-traffic-instanced">
      {redMeshes.map((m, idx) => (
        <instancedMesh
          key={`red-${idx}`}
          ref={(el) => {
            redInstancedRefs.current[idx] = el;
          }}
          args={[m.geometry, m.material, redCars.length]}
          frustumCulled={false}
        />
      ))}

      {purpleMeshes.map((m, idx) => (
        <instancedMesh
          key={`purple-${idx}`}
          ref={(el) => {
            purpleInstancedRefs.current[idx] = el;
          }}
          args={[m.geometry, m.material, purpleCars.length]}
          frustumCulled={false}
        />
      ))}

      {/* Warm Halogen Headlights */}
      <instancedMesh
        ref={headlightsRef}
        args={[undefined, undefined, carList.length * 2]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial
          color="#ffe4b5"
          emissive="#ffe4b5"
          emissiveIntensity={2.6}
          toneMapped={false}
          roughness={0.2}
        />
      </instancedMesh>

      {/* Ruby Taillights */}
      <instancedMesh
        ref={taillightsRef}
        args={[undefined, undefined, carList.length * 2]}
        frustumCulled={false}
      >
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial
          color="#d92626"
          emissive="#e02424"
          emissiveIntensity={2.8}
          toneMapped={false}
          roughness={0.2}
        />
      </instancedMesh>
    </group>
  );
}

useGLTF.preload(RED_CAR_PATH);
useGLTF.preload(PURPLE_CAR_PATH);
