import { useEffect, useRef } from "react";
import { useGLTF, Clone } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSceneStore, DOCKS, type DockInfo } from "../../utils/useSceneStore";
import CaptainCharacter from "./CaptainCharacter";

interface KeyState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
}

function useKeysRef() {
  const keysRef = useRef<KeyState>({
    forward: false,
    backward: false,
    left: false,
    right: false,
  });

  useEffect(() => {
    const resetKeys = () => {
      keysRef.current.forward = false;
      keysRef.current.backward = false;
      keysRef.current.left = false;
      keysRef.current.right = false;
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const { hasEntered, isMapOpen, dockingTarget } = useSceneStore.getState();
      if (!hasEntered || isMapOpen || dockingTarget) return;

      if (e.key === "w" || e.key === "W" || e.key === "ArrowUp")
        keysRef.current.forward = true;
      if (e.key === "s" || e.key === "S" || e.key === "ArrowDown")
        keysRef.current.backward = true;
      if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft")
        keysRef.current.left = true;
      if (e.key === "d" || e.key === "D" || e.key === "ArrowRight")
        keysRef.current.right = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "w" || e.key === "W" || e.key === "ArrowUp")
        keysRef.current.forward = false;
      if (e.key === "s" || e.key === "S" || e.key === "ArrowDown")
        keysRef.current.backward = false;
      if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft")
        keysRef.current.left = false;
      if (e.key === "d" || e.key === "D" || e.key === "ArrowRight")
        keysRef.current.right = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", resetKeys);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", resetKeys);
    };
  }, []);

  return keysRef;
}

const BOAT_PATH = "/3d-models/boat_1.glb";
const BOAT_BASE_Y = 3.1;

// Solid Gezira Island / Cairo Tower collision circle (center [0, -400], plinth r=52 + boat clearance 6 = 58)
const TOWER_CENTER_X = 0;
const TOWER_CENTER_Z = -400;
const TOWER_COLLISION_RADIUS = 58;

// Original chase camera offsets preserved per user request
const Y_AXIS = new THREE.Vector3(0, 1, 0);
const _camOffset = new THREE.Vector3();
const _targetCamPos = new THREE.Vector3();
const _lookOffset = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _moorPos = new THREE.Vector3();
const _quayStart = new THREE.Vector3();
const _walkEnd = new THREE.Vector3();
const _charPos = new THREE.Vector3();

function BrassFanous({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 1.15, 8]} />
        <meshStandardMaterial color="#8a6b35" roughness={0.42} metalness={0.78} />
      </mesh>
      <mesh position={[0, 0.24, 0]}>
        <coneGeometry args={[0.24, 0.2, 6]} />
        <meshStandardMaterial color="#a88446" roughness={0.38} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.14, 0.12, 0.3, 8]} />
        <meshStandardMaterial
          color="#ffd08a"
          emissive="#ff9d3b"
          emissiveIntensity={2.0}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function Boat() {
  const boatRef = useRef<THREE.Group>(null);
  const ashoreCharRef = useRef<THREE.Group>(null);
  const keysRef = useKeysRef();
  const boatData = useGLTF(BOAT_PATH);

  const savedTransform = useSceneStore((state) => state.savedBoatTransform);
  const dockingTarget = useSceneStore((state) => state.dockingTarget);
  const isFirstFrame = useRef(true);

  // Disembark & walk-to-building cinematic state (0 -> 0.55s moor, 0.55 -> 2.15s walk street -> fade to building)
  const dockElapsedRef = useRef(0);
  const activeDockRef = useRef<DockInfo | null>(null);
  const didTriggerSceneRef = useRef(false);

  const cameraPosRef = useRef(new THREE.Vector3(0, 16.5, 288));
  const cameraLookAtRef = useRef(new THREE.Vector3(0, 4, 220));

  const MOVEMENT_SPEED = 35;
  const TURN_SPEED = 1.8;

  useEffect(() => {
    if (dockingTarget) {
      dockElapsedRef.current = 0;
      didTriggerSceneRef.current = false;
      activeDockRef.current = DOCKS.find((d) => d.id === dockingTarget) || null;
    } else {
      dockElapsedRef.current = 0;
      activeDockRef.current = null;
      didTriggerSceneRef.current = false;
    }
  }, [dockingTarget]);

  useFrame((state, delta) => {
    if (!boatRef.current) return;
    const dt = Math.min(delta, 0.05);
    const keys = keysRef.current;

    if (isFirstFrame.current) {
      isFirstFrame.current = false;
      const cur = useSceneStore.getState().savedBoatTransform;
      boatRef.current.position.set(cur.position[0], cur.position[1], cur.position[2]);
      boatRef.current.rotation.set(0, cur.rotationY, 0);

      _camOffset.set(0, 13, 48).applyAxisAngle(Y_AXIS, cur.rotationY);
      _targetCamPos.copy(boatRef.current.position).add(_camOffset);
      cameraPosRef.current.copy(_targetCamPos);

      _lookOffset.set(0, 3.5, -20).applyAxisAngle(Y_AXIS, cur.rotationY);
      _targetLookAt.copy(boatRef.current.position).add(_lookOffset);
      cameraLookAtRef.current.copy(_targetLookAt);

      state.camera.position.copy(_targetCamPos);
      state.camera.lookAt(_targetLookAt);
    }

    // ── CINEMATIC DISEMBARK & WALK-TO-BUILDING SEQUENCE ──
    const dock = activeDockRef.current;
    if (dock && useSceneStore.getState().dockingTarget) {
      dockElapsedRef.current += dt;
      const elapsed = dockElapsedRef.current;

      // Target mooring spot alongside quay steps
      if (dock.side === 0) {
        _moorPos.set(0, BOAT_BASE_Y, -340);
        _quayStart.set(0, 1.5, -352);
        _walkEnd.set(0, 1.5, -384);
      } else {
        _moorPos.set(dock.side * 49, BOAT_BASE_Y, dock.pos[2]);
        _quayStart.set(dock.side * 61.5, 1.55, dock.pos[2]);
        _walkEnd.set(dock.buildingPos[0], 1.55, dock.buildingPos[2]);
      }

      // Phase 1 (0 -> 0.6s): Boat glides smoothly alongside the quay
      const moorAlpha = Math.min(dt * 5.2, 0.22);
      boatRef.current.position.lerp(_moorPos, moorAlpha);
      boatRef.current.rotation.x *= 0.85;
      boatRef.current.rotation.z *= 0.85;

      // Sync saved boat transform at the quay so returning puts boat neatly docked
      const storeTransform = useSceneStore.getState().savedBoatTransform;
      storeTransform.position[0] = boatRef.current.position.x;
      storeTransform.position[1] = boatRef.current.position.y;
      storeTransform.position[2] = boatRef.current.position.z;
      storeTransform.rotationY = boatRef.current.rotation.y;

      // Phase 2 (0.45 -> 2.15s): Character steps off onto quay & walks across the Corniche street toward the building
      const walkProgress = Math.max(0, Math.min(1, (elapsed - 0.45) / 1.65));
      const smoothWalk = walkProgress * walkProgress * (3 - 2 * walkProgress);
      _charPos.lerpVectors(_quayStart, _walkEnd, smoothWalk);

      if (ashoreCharRef.current) {
        ashoreCharRef.current.visible = elapsed >= 0.42;
        ashoreCharRef.current.position.copy(_charPos);
        // Face directly toward the destination building
        const walkYaw = Math.atan2(
          _walkEnd.x - _quayStart.x,
          _walkEnd.z - _quayStart.z
        );
        ashoreCharRef.current.rotation.y = walkYaw + Math.PI;
      }

      // Camera tracks character stepping onto the Corniche street & pushes toward the building
      if (dock.side === 0) {
        _targetCamPos.set(
          16 * (1 - smoothWalk * 0.4),
          12 + smoothWalk * 8,
          _charPos.z + 28
        );
        _targetLookAt.set(0, 14 + smoothWalk * 20, -400);
      } else {
        _targetCamPos.set(
          _charPos.x - dock.side * (24 - smoothWalk * 6),
          9.5 + smoothWalk * 6.5,
          dock.pos[2] + 18 * (1 - smoothWalk * 0.35)
        );
        _targetLookAt.set(
          dock.side * 138,
          14 + smoothWalk * 16,
          dock.pos[2]
        );
      }

      const camRate = Math.min(dt * 3.8, 0.14);
      cameraPosRef.current.lerp(_targetCamPos, camRate);
      cameraLookAtRef.current.lerp(_targetLookAt, camRate * 1.15);
      state.camera.position.copy(cameraPosRef.current);
      state.camera.lookAt(cameraLookAtRef.current);

      // Phase 3 (~2.0s): Transition with midnight veil fade-out into the building showcase page
      if (elapsed >= 2.0 && !didTriggerSceneRef.current) {
        didTriggerSceneRef.current = true;
        useSceneStore.getState().setCurrentScene(dock.id);
        useSceneStore.getState().setDockingTarget(null);
      }
      return;
    }

    // ── NORMAL SAILING MODE ──
    const isCruising = keys.forward || keys.backward || keys.left || keys.right;
    if (isCruising && !useSceneStore.getState().hasSeenOnboarding) {
      useSceneStore.getState().setHasSeenOnboarding(true);
    }

    if (keys.forward) {
      boatRef.current.translateZ(-MOVEMENT_SPEED * dt);
    }
    if (keys.backward) {
      boatRef.current.translateZ(MOVEMENT_SPEED * 0.5 * dt);
    }
    if (keys.left) {
      boatRef.current.rotation.y += TURN_SPEED * dt;
    }
    if (keys.right) {
      boatRef.current.rotation.y -= TURN_SPEED * dt;
    }

    const t = state.clock.getElapsedTime();
    const isMoving = keys.forward || keys.backward;
    const waveBob = Math.sin(t * 2.2) * 0.12;
    const waveRoll =
      Math.sin(t * 1.6) * 0.03 + (keys.left ? 0.04 : keys.right ? -0.04 : 0);
    const wavePitch = (isMoving ? -0.03 : 0) + Math.cos(t * 1.8) * 0.02;

    boatRef.current.position.y = BOAT_BASE_Y + waveBob;
    boatRef.current.rotation.z = waveRoll;
    boatRef.current.rotation.x = wavePitch;

    // 1. River basin seawall confinement (keeps boat strictly inside narrowed river width)
    boatRef.current.position.x = Math.max(-50, Math.min(50, boatRef.current.position.x));
    boatRef.current.position.z = Math.max(-410, Math.min(260, boatRef.current.position.z));

    // 2. Solid Cairo Tower & Gezira Island Plinth Collision Hitbox (prevents sailing into tower!)
    const dx = boatRef.current.position.x - TOWER_CENTER_X;
    const dz = boatRef.current.position.z - TOWER_CENTER_Z;
    const distToTower = Math.hypot(dx, dz);
    if (distToTower < TOWER_COLLISION_RADIUS) {
      if (distToTower > 0.001) {
        const pushScale = TOWER_COLLISION_RADIUS / distToTower;
        boatRef.current.position.x = TOWER_CENTER_X + dx * pushScale;
        boatRef.current.position.z = TOWER_CENTER_Z + dz * pushScale;
      } else {
        boatRef.current.position.z = TOWER_CENTER_Z + TOWER_COLLISION_RADIUS;
      }
    }

    // Sync transform to store
    const storeTransform = useSceneStore.getState().savedBoatTransform;
    storeTransform.position[0] = boatRef.current.position.x;
    storeTransform.position[1] = boatRef.current.position.y;
    storeTransform.position[2] = boatRef.current.position.z;
    storeTransform.rotationY = boatRef.current.rotation.y;

    // Original Chase Camera Framing ([0, 13, 48] -> [0, 3.5, -20])
    const boatPos = boatRef.current.position;
    const boatRotY = boatRef.current.rotation.y;

    _camOffset.set(0, 13, 48).applyAxisAngle(Y_AXIS, boatRotY);
    _targetCamPos.copy(boatPos).add(_camOffset);

    _lookOffset.set(0, 3.5, -20).applyAxisAngle(Y_AXIS, boatRotY);
    _targetLookAt.copy(boatPos).add(_lookOffset);

    const lerpRate = Math.min(dt * 5.0, 0.18);
    cameraPosRef.current.lerp(_targetCamPos, lerpRate);
    cameraLookAtRef.current.lerp(_targetLookAt, lerpRate * 1.2);

    state.camera.position.copy(cameraPosRef.current);
    state.camera.lookAt(cameraLookAtRef.current);
  });

  return (
    <>
      <group
        ref={boatRef}
        name="player-boat"
        position={savedTransform.position}
        rotation={[0, savedTransform.rotationY, 0]}
      >
        {/* 1. Wooden Felucca Hull */}
        <Clone
          object={boatData.scene}
          scale={[10, 10, 10]}
          rotation={[0, Math.PI, 0]}
        />

        {/* 2. Articulated 3D Sailor (Ahmed) seated squarely on the wooden cross-bench (top y=-1.92, z=3.6) */}
        {!dockingTarget && (
          <group position={[0, -1.92, 3.6]}>
            <CaptainCharacter mode="seated" scale={4.95} />
          </group>
        )}

        {/* 3. Twin Warm Bow Brass Fanous Lanterns mounted flush on the gunwale shoulders */}
        <BrassFanous position={[-1.55, -0.15, -7.4]} />
        <BrassFanous position={[1.55, -0.15, -7.4]} />

        <pointLight
          position={[1.8, 3.6, 6.2]}
          intensity={14}
          distance={22}
          decay={2}
          color="#ffb868"
        />

        {/* 4. Bow Tip Navigation Light resting directly on the bow stem (y=-0.68) */}
        <group position={[0, -0.42, -9.65]}>
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.11, 0.15, 0.24, 8]} />
            <meshStandardMaterial color="#8a6b35" roughness={0.4} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <sphereGeometry args={[0.15, 12, 12]} />
            <meshStandardMaterial
              color="#e2eefc"
              emissive="#cfe4ff"
              emissiveIntensity={2.2}
              toneMapped={false}
              roughness={0.2}
            />
          </mesh>
        </group>
      </group>

      {/* Ashore Walking Character during Cinematic Dock-to-Building Sequence */}
      {dockingTarget && (
        <group ref={ashoreCharRef} visible={false}>
          <CaptainCharacter mode="walking" scale={2.85} />
          <pointLight
            position={[0.8, 2.8, 0]}
            intensity={18}
            distance={22}
            decay={2}
            color="#ffaa4c"
          />
        </group>
      )}
    </>
  );
}

useGLTF.preload(BOAT_PATH);
