import { useMemo, useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import {
  useTexture,
  Stars,
  Environment as DreiEnvironment,
  Lightformer,
} from "@react-three/drei";
import * as THREE from "three";
import { NileWater } from "../utils/NileWater";
import { MOON_POSITION } from "../utils/sceneConstants";

// Smooth radial-elliptical horizon glow reaching alpha=0 well inside plane edges
function createHorizonGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 512, 256);
    ctx.save();
    ctx.translate(256, 224);
    ctx.scale(1.9, 0.72);
    const cool = ctx.createRadialGradient(0, 0, 6, 0, 0, 128);
    cool.addColorStop(0, "rgba(38, 58, 96, 0.34)");
    cool.addColorStop(0.45, "rgba(18, 32, 58, 0.16)");
    cool.addColorStop(0.8, "rgba(6, 12, 26, 0.03)");
    cool.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cool;
    ctx.beginPath();
    ctx.arc(0, 0, 128, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(256, 232);
    ctx.scale(1.4, 0.45);
    const warm = ctx.createRadialGradient(0, 0, 4, 0, 0, 96);
    warm.addColorStop(0, "rgba(218, 152, 76, 0.22)");
    warm.addColorStop(0.5, "rgba(168, 108, 48, 0.06)");
    warm.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = warm;
    ctx.beginPath();
    ctx.arc(0, 0, 96, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Environment() {
  const waterNormals = useTexture("/waternormals.jpg");

  // Fresh disposable NileWater per mount (guarantees live normalSampler & FBO on every return from buildings, zero leak)
  const waterObject = useMemo(() => {
    const clonedNormals = waterNormals.clone();
    clonedNormals.wrapS = THREE.RepeatWrapping;
    clonedNormals.wrapT = THREE.RepeatWrapping;
    clonedNormals.needsUpdate = true;

    const geom = new THREE.PlaneGeometry(114, 740);
    const water = new NileWater(geom, {
      textureWidth: 384,
      textureHeight: 384,
      waterNormals: clonedNormals,
      sunDirection: new THREE.Vector3(-0.22, 0.72, -0.66).normalize(),
      sunColor: 0xcce2ff,
      waterColor: 0x07182c,
      distortionScale: 3.4,
      fog: true,
    });
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -0.95, -70);
    return { water, clonedNormals };
  }, [waterNormals]);

  const horizonTexture = useMemo(() => createHorizonGlowTexture(), []);
  const waterRef = useRef<NileWater | null>(null);

  useEffect(() => {
    waterRef.current = waterObject.water;
    return () => {
      waterRef.current = null;
      waterObject.water.dispose();
      waterObject.clonedNormals.dispose();
    };
  }, [waterObject]);

  useEffect(() => {
    return () => {
      horizonTexture.dispose();
    };
  }, [horizonTexture]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const water = waterRef.current;
    if (!water) return;
    const mat = water.material as THREE.ShaderMaterial;
    if (mat?.uniforms?.time) {
      mat.uniforms.time.value += dt * 0.48;
    }
  });

  return (
    <>
      <color attach="background" args={["#02050d"]} />
      <fog attach="fog" args={["#071021", 210, 760]} />

      <DreiEnvironment resolution={128} frames={1} environmentIntensity={0.28}>
        <color attach="background" args={["#071021"]} />
        <ambientLight intensity={0.35} color="#58749c" />
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#1e3558"
          position={[0, 14, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={24}
        />
        <Lightformer
          form="circle"
          intensity={2.4}
          color="#dce8f8"
          position={[-12, 12, -24]}
          scale={7}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#e08a38"
          position={[-18, 2, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[26, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#e08a38"
          position={[18, 2, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[26, 4, 1]}
        />
      </DreiEnvironment>

      <Stars
        radius={420}
        depth={120}
        count={2600}
        factor={3.8}
        saturation={0.35}
        fade
        speed={0.55}
      />

      {/* Seamless Distant Cairo Horizon Atmospheric Glow */}
      <mesh position={[0, 86, -610]}>
        <planeGeometry args={[1400, 260]} />
        <meshBasicMaterial
          map={horizonTexture}
          transparent
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Nocturnal Chiaroscuro Light Rig */}
      <hemisphereLight args={["#3b5984", "#120d08", 0.34]} />
      <directionalLight
        position={[MOON_POSITION[0], MOON_POSITION[1] + 20, MOON_POSITION[2] + 60]}
        intensity={1.85}
        color="#d8e6f8"
      />
      <directionalLight
        position={[55, 28, 170]}
        intensity={0.32}
        color="#58749c"
      />

      {/* 1. Fresh Disposable River Basin (never disappears on return from buildings!) */}
      <primitive object={waterObject.water} dispose={null} />

      {/* 2. Raised Basalt Riverbanks (top at Y = +1.50, well above water Y = -0.95) */}
      <mesh position={[-258.5, 0.25, -70]}>
        <boxGeometry args={[400, 2.5, 740]} />
        <meshStandardMaterial color="#0c0e13" roughness={0.92} envMapIntensity={0.35} />
      </mesh>
      <mesh position={[258.5, 0.25, -70]}>
        <boxGeometry args={[400, 2.5, 740]} />
        <meshStandardMaterial color="#0c0e13" roughness={0.92} envMapIntensity={0.35} />
      </mesh>

      {/* 3. Tall Stone Corniche Embankment Seawalls (X in [56.5, 59.5], Y in [-1.5, +1.55]) */}
      <mesh position={[-58, 0.02, -70]}>
        <boxGeometry args={[3, 3.05, 740]} />
        <meshStandardMaterial color="#1d2027" roughness={0.88} envMapIntensity={0.35} />
      </mesh>
      <mesh position={[58, 0.02, -70]}>
        <boxGeometry args={[3, 3.05, 740]} />
        <meshStandardMaterial color="#1d2027" roughness={0.88} envMapIntensity={0.35} />
      </mesh>

      {/* 4. Raised Corniche Stone Parapet Barriers (top at Y = +2.25) */}
      <mesh position={[-60, 1.85, -70]}>
        <boxGeometry args={[1.1, 0.9, 740]} />
        <meshStandardMaterial color="#252932" roughness={0.86} envMapIntensity={0.35} />
      </mesh>
      <mesh position={[60, 1.85, -70]}>
        <boxGeometry args={[1.1, 0.9, 740]} />
        <meshStandardMaterial color="#252932" roughness={0.86} envMapIntensity={0.35} />
      </mesh>

      {/* 5. Weathered Chalk Road Dashes */}
      <RoadDashes />

      {/* 6. Weathered Chalk Outer Lane Boundaries */}
      <mesh position={[-100, 1.52, -70]}>
        <boxGeometry args={[0.38, 0.04, 740]} />
        <meshStandardMaterial color="#7c8694" roughness={0.9} opacity={0.34} transparent />
      </mesh>
      <mesh position={[100, 1.52, -70]}>
        <boxGeometry args={[0.38, 0.04, 740]} />
        <meshStandardMaterial color="#7c8694" roughness={0.9} opacity={0.34} transparent />
      </mesh>
    </>
  );
}

function RoadDashes() {
  const dashCount = 62;
  const leftMeshRef = useRef<THREE.InstancedMesh>(null);
  const rightMeshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (leftMeshRef.current && rightMeshRef.current) {
      for (let i = 0; i < dashCount; i++) {
        const z = 300 - i * 12;

        dummy.position.set(-80, 1.52, z);
        dummy.updateMatrix();
        leftMeshRef.current.setMatrixAt(i, dummy.matrix);

        dummy.position.set(80, 1.52, z);
        dummy.updateMatrix();
        rightMeshRef.current.setMatrixAt(i, dummy.matrix);
      }
      leftMeshRef.current.instanceMatrix.needsUpdate = true;
      rightMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  return (
    <>
      <instancedMesh
        ref={leftMeshRef}
        args={[undefined, undefined, dashCount]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.36, 0.04, 4]} />
        <meshStandardMaterial color="#7c8694" roughness={0.9} opacity={0.4} transparent />
      </instancedMesh>
      <instancedMesh
        ref={rightMeshRef}
        args={[undefined, undefined, dashCount]}
        frustumCulled={false}
      >
        <boxGeometry args={[0.36, 0.04, 4]} />
        <meshStandardMaterial color="#7c8694" roughness={0.9} opacity={0.4} transparent />
      </instancedMesh>
    </>
  );
}
