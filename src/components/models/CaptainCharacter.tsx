import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CaptainCharacterProps {
  /** 'seated' aboard the Nile skiff vs 'walking' ashore toward a Corniche building */
  mode: "seated" | "walking";
  scale?: number;
}

// Sculpted organic curl cluster offsets for short dark curly hair
const CURL_TUFTS: [number, number, number, number][] = [
  [0, 0.095, -0.01, 0.044],
  [-0.045, 0.088, -0.025, 0.038],
  [0.045, 0.088, -0.025, 0.038],
  [-0.068, 0.066, 0.01, 0.036],
  [0.068, 0.066, 0.01, 0.036],
  [-0.038, 0.082, 0.045, 0.042],
  [0.038, 0.082, 0.045, 0.042],
  [0, 0.074, 0.068, 0.042],
  [-0.062, 0.045, 0.055, 0.036],
  [0.062, 0.045, 0.055, 0.036],
  [-0.025, 0.092, -0.052, 0.034],
  [0.025, 0.092, -0.052, 0.034],
  [0, 0.04, 0.08, 0.038],
];

/**
 * Anatomically proportioned 3D likeness of Ahmed Elnaggar (~1.78 local units standing):
 * broad-shouldered build, short dark curly hair, full neatly trimmed beard,
 * and warm off-white textured knit crewneck sweater over dark midnight trousers.
 *
 * Local frame:
 *  - Faces -Z (forward along boat bow / walking direction)
 *  - Standing mode: soles of shoes at y = 0, crown of head at y = 1.78
 *  - Seated mode: pelvis shifted so underside of seated thighs sits flush at y = 0
 */
export default function CaptainCharacter({
  mode,
  scale = 2.85,
}: CaptainCharacterProps) {
  const rootRef = useRef<THREE.Group>(null);
  const upperBodyRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const leftHipRef = useRef<THREE.Group>(null);
  const leftKneeRef = useRef<THREE.Group>(null);
  const rightHipRef = useRef<THREE.Group>(null);
  const rightKneeRef = useRef<THREE.Group>(null);

  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (mode === "walking") {
      const phase = t * 7.2;
      const stride = Math.sin(phase);
      const oppStride = -stride;

      if (rootRef.current) {
        rootRef.current.position.y = Math.abs(Math.cos(phase)) * 0.045;
      }
      if (upperBodyRef.current) {
        upperBodyRef.current.rotation.x = 0.045;
        upperBodyRef.current.rotation.y = -stride * 0.08;
        upperBodyRef.current.rotation.z = stride * 0.022;
      }
      if (headRef.current) {
        headRef.current.rotation.y = stride * 0.04;
        headRef.current.rotation.x = -0.02;
      }

      // Legs: +X swings thigh forward (-Z), -X bends knee backward (+Z)
      if (leftHipRef.current) {
        leftHipRef.current.rotation.x = stride * 0.46;
        leftHipRef.current.rotation.z = 0;
      }
      if (leftKneeRef.current) {
        leftKneeRef.current.rotation.x = -Math.max(0, -stride) * 0.6 - 0.08;
      }
      if (rightHipRef.current) {
        rightHipRef.current.rotation.x = oppStride * 0.46;
        rightHipRef.current.rotation.z = 0;
      }
      if (rightKneeRef.current) {
        rightKneeRef.current.rotation.x = -Math.max(0, -oppStride) * 0.6 - 0.08;
      }

      if (leftShoulderRef.current) {
        leftShoulderRef.current.rotation.x = oppStride * 0.35;
        leftShoulderRef.current.rotation.z = 0.08;
      }
      if (leftElbowRef.current) {
        leftElbowRef.current.rotation.x = 0.24 + Math.max(0, oppStride) * 0.28;
      }

      if (rightShoulderRef.current) {
        rightShoulderRef.current.rotation.x = 0.36 + stride * 0.07;
        rightShoulderRef.current.rotation.z = -0.1;
      }
      if (rightElbowRef.current) {
        rightElbowRef.current.rotation.x = 0.88 + Math.cos(phase) * 0.05;
      }
    } else {
      // Seated solidly on the boat's wooden cross-bench (hips flush at y = 0)
      const breath = Math.sin(t * 1.65);
      if (rootRef.current) {
        rootRef.current.position.y = -0.84 + breath * 0.008;
      }
      if (upperBodyRef.current) {
        upperBodyRef.current.rotation.x = 0.08 + breath * 0.014;
        upperBodyRef.current.rotation.y = Math.sin(t * 0.5) * 0.045;
        upperBodyRef.current.rotation.z = Math.sin(t * 1.05) * 0.014;
      }
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 0.42) * 0.13;
        headRef.current.rotation.x = -0.04 + Math.sin(t * 0.75) * 0.02;
      }

      // Legs seated forward with calves angled cleanly onto the wooden floorboards (zero hull clip)
      if (leftHipRef.current) {
        leftHipRef.current.rotation.x = 1.32;
        leftHipRef.current.rotation.z = -0.1;
      }
      if (leftKneeRef.current) leftKneeRef.current.rotation.x = -0.84;
      if (rightHipRef.current) {
        rightHipRef.current.rotation.x = 1.32;
        rightHipRef.current.rotation.z = 0.1;
      }
      if (rightKneeRef.current) rightKneeRef.current.rotation.x = -0.84;

      // Arms relaxed & confident, reaching slightly outward/forward along the boat sides
      if (leftShoulderRef.current) {
        leftShoulderRef.current.rotation.x = 0.28 + Math.sin(t * 1.25) * 0.025;
        leftShoulderRef.current.rotation.z = 0.22;
      }
      if (leftElbowRef.current) {
        leftElbowRef.current.rotation.x = 0.78;
      }
      if (rightShoulderRef.current) {
        rightShoulderRef.current.rotation.x = 0.28 + Math.cos(t * 1.15) * 0.025;
        rightShoulderRef.current.rotation.z = -0.22;
      }
      if (rightElbowRef.current) {
        rightElbowRef.current.rotation.x = 0.78;
      }
    }
  });

  return (
    <group scale={[scale, scale, scale]}>
      <group ref={rootRef} position={[0, mode === "seated" ? -0.84 : 0, 0]}>
        {/* ── PELVIS / HIPS ── */}
        <mesh position={[0, 0.92, 0]} scale={[1.24, 0.86, 0.82]}>
          <sphereGeometry args={[0.138, 12, 10]} />
          <meshStandardMaterial color="#151b26" roughness={0.85} />
        </mesh>

        {/* ── LEFT LEG (hip y = 0.92, knee -0.45, shoe sole at y = 0) ── */}
        <group ref={leftHipRef} position={[-0.105, 0.92, 0]}>
          <mesh position={[0, -0.225, 0]}>
            <cylinderGeometry args={[0.078, 0.06, 0.44, 10]} />
            <meshStandardMaterial color="#171e2b" roughness={0.84} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <sphereGeometry args={[0.058, 8, 8]} />
            <meshStandardMaterial color="#171e2b" roughness={0.84} />
          </mesh>
          <group ref={leftKneeRef} position={[0, -0.45, 0]}>
            <mesh position={[0, -0.205, 0]}>
              <cylinderGeometry args={[0.058, 0.042, 0.41, 10]} />
              <meshStandardMaterial color="#141a25" roughness={0.86} />
            </mesh>
            <mesh position={[0, -0.435, -0.055]}>
              <boxGeometry args={[0.098, 0.072, 0.23]} />
              <meshStandardMaterial color="#1d1612" roughness={0.62} />
            </mesh>
          </group>
        </group>

        {/* ── RIGHT LEG ── */}
        <group ref={rightHipRef} position={[0.105, 0.92, 0]}>
          <mesh position={[0, -0.225, 0]}>
            <cylinderGeometry args={[0.078, 0.06, 0.44, 10]} />
            <meshStandardMaterial color="#171e2b" roughness={0.84} />
          </mesh>
          <mesh position={[0, -0.45, 0]}>
            <sphereGeometry args={[0.058, 8, 8]} />
            <meshStandardMaterial color="#171e2b" roughness={0.84} />
          </mesh>
          <group ref={rightKneeRef} position={[0, -0.45, 0]}>
            <mesh position={[0, -0.205, 0]}>
              <cylinderGeometry args={[0.058, 0.042, 0.41, 10]} />
              <meshStandardMaterial color="#141a25" roughness={0.86} />
            </mesh>
            <mesh position={[0, -0.435, -0.055]}>
              <boxGeometry args={[0.098, 0.072, 0.23]} />
              <meshStandardMaterial color="#1d1612" roughness={0.62} />
            </mesh>
          </group>
        </group>

        {/* ── UPPER BODY (broad athletic silhouette, cream ribbed knit crewneck sweater) ── */}
        <group ref={upperBodyRef} position={[0, 0.98, 0]}>
          {/* Ribbed Sweater Hem Band */}
          <mesh position={[0, 0.015, 0]} scale={[1.0, 1.0, 0.68]}>
            <cylinderGeometry args={[0.165, 0.168, 0.065, 16]} />
            <meshStandardMaterial color="#c6bba8" roughness={0.88} />
          </mesh>

          {/* Off-White Textured Crewneck Sweater Torso (broad chest, natural taper) */}
          <mesh position={[0, 0.25, 0]} scale={[1.0, 1.0, 0.66]}>
            <cylinderGeometry args={[0.215, 0.165, 0.46, 16]} />
            <meshStandardMaterial color="#d9d0c1" roughness={0.84} metalness={0.02} />
          </mesh>

          {/* Broad Athletic Shoulder Yoke (bi-deltoid span ~0.50) */}
          <mesh position={[0, 0.465, 0]} scale={[1.0, 0.44, 0.56]}>
            <sphereGeometry args={[0.242, 16, 12]} />
            <meshStandardMaterial color="#d9d0c1" roughness={0.84} metalness={0.02} />
          </mesh>

          {/* Crewneck Ribbed Collar Ring */}
          <mesh position={[0, 0.51, -0.005]} rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 0.92, 1.0]}>
            <torusGeometry args={[0.082, 0.022, 10, 18]} />
            <meshStandardMaterial color="#cbc0ae" roughness={0.88} />
          </mesh>

          {/* ── NECK & SCULPTED HEAD (Ahmed's likeness) ── */}
          <mesh position={[0, 0.545, 0]}>
            <cylinderGeometry args={[0.06, 0.068, 0.11, 12]} />
            <meshStandardMaterial color="#cfa282" roughness={0.64} />
          </mesh>

          <group ref={headRef} position={[0, 0.675, -0.008]}>
            {/* Sculpted Head & Cheeks (warm olive skin) */}
            <mesh scale={[0.92, 1.14, 0.98]}>
              <sphereGeometry args={[0.1, 18, 16]} />
              <meshStandardMaterial color="#d5a888" roughness={0.62} />
            </mesh>

            {/* Ears */}
            <mesh position={[-0.092, -0.005, 0.006]} scale={[0.42, 0.88, 0.62]}>
              <sphereGeometry args={[0.024, 8, 8]} />
              <meshStandardMaterial color="#cb9d7d" roughness={0.66} />
            </mesh>
            <mesh position={[0.092, -0.005, 0.006]} scale={[0.42, 0.88, 0.62]}>
              <sphereGeometry args={[0.024, 8, 8]} />
              <meshStandardMaterial color="#cb9d7d" roughness={0.66} />
            </mesh>

            {/* Subtle Facial Features (visible from side/3/4 walking view) */}
            <mesh position={[-0.032, 0.026, -0.09]}>
              <boxGeometry args={[0.032, 0.01, 0.012]} />
              <meshStandardMaterial color="#1d1714" roughness={0.88} />
            </mesh>
            <mesh position={[0.032, 0.026, -0.09]}>
              <boxGeometry args={[0.032, 0.01, 0.012]} />
              <meshStandardMaterial color="#1d1714" roughness={0.88} />
            </mesh>
            <mesh position={[-0.032, 0.008, -0.092]}>
              <sphereGeometry args={[0.01, 8, 8]} />
              <meshStandardMaterial color="#1a1412" roughness={0.35} />
            </mesh>
            <mesh position={[0.032, 0.008, -0.092]}>
              <sphereGeometry args={[0.01, 8, 8]} />
              <meshStandardMaterial color="#1a1412" roughness={0.35} />
            </mesh>
            {/* Nose */}
            <mesh position={[0, -0.008, -0.098]} scale={[0.7, 1.0, 0.8]}>
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshStandardMaterial color="#ce9f7f" roughness={0.64} />
            </mesh>

            {/* Full Neatly Trimmed Dark-Brown Beard & Jaw Wrap */}
            <mesh position={[0, -0.056, -0.028]} scale={[0.92, 0.62, 0.88]}>
              <sphereGeometry args={[0.094, 14, 12]} />
              <meshStandardMaterial color="#2a1f17" roughness={0.92} />
            </mesh>
            {/* Mustache Accent */}
            <mesh position={[0, -0.03, -0.09]} scale={[1.15, 0.45, 0.55]}>
              <sphereGeometry args={[0.024, 10, 8]} />
              <meshStandardMaterial color="#261b14" roughness={0.92} />
            </mesh>

            {/* Tapered Dark Hair Base (back & sides) */}
            <mesh position={[0, 0.024, 0.018]} scale={[0.95, 1.02, 1.02]}>
              <sphereGeometry args={[0.1, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
              <meshStandardMaterial color="#1a1512" roughness={0.9} />
            </mesh>
            <mesh position={[0, 0.004, 0.044]} scale={[0.9, 0.88, 0.72]}>
              <sphereGeometry args={[0.095, 12, 10]} />
              <meshStandardMaterial color="#1a1512" roughness={0.92} />
            </mesh>

            {/* Textured Short Curly Hair Tufts across Crown & Back */}
            {CURL_TUFTS.map(([x, y, z, r], idx) => (
              <mesh key={idx} position={[x, y, z]}>
                <sphereGeometry args={[r, 8, 8]} />
                <meshStandardMaterial color="#191411" roughness={0.92} />
              </mesh>
            ))}
          </group>

          {/* ── LEFT ARM (2-segment cream knit sleeve + hand) ── */}
          <group ref={leftShoulderRef} position={[-0.252, 0.445, 0]}>
            <mesh>
              <sphereGeometry args={[0.068, 10, 8]} />
              <meshStandardMaterial color="#d9d0c1" roughness={0.84} />
            </mesh>
            <mesh position={[0, -0.145, 0]}>
              <cylinderGeometry args={[0.062, 0.052, 0.29, 10]} />
              <meshStandardMaterial color="#d9d0c1" roughness={0.84} />
            </mesh>
            <group ref={leftElbowRef} position={[0, -0.29, 0]}>
              <mesh>
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshStandardMaterial color="#d3c9b9" roughness={0.84} />
              </mesh>
              <mesh position={[0, -0.13, 0]}>
                <cylinderGeometry args={[0.05, 0.04, 0.26, 10]} />
                <meshStandardMaterial color="#d3c9b9" roughness={0.84} />
              </mesh>
              {/* Ribbed Cuff */}
              <mesh position={[0, -0.245, 0]}>
                <cylinderGeometry args={[0.042, 0.039, 0.038, 10]} />
                <meshStandardMaterial color="#c6bba8" roughness={0.88} />
              </mesh>
              {/* Hand */}
              <mesh position={[0, -0.295, -0.01]}>
                <boxGeometry args={[0.048, 0.088, 0.064]} />
                <meshStandardMaterial color="#d5a888" roughness={0.64} />
              </mesh>
            </group>
          </group>

          {/* ── RIGHT ARM (2-segment cream knit sleeve + hand + Fanous ashore) ── */}
          <group ref={rightShoulderRef} position={[0.252, 0.445, 0]}>
            <mesh>
              <sphereGeometry args={[0.068, 10, 8]} />
              <meshStandardMaterial color="#d9d0c1" roughness={0.84} />
            </mesh>
            <mesh position={[0, -0.145, 0]}>
              <cylinderGeometry args={[0.062, 0.052, 0.29, 10]} />
              <meshStandardMaterial color="#d9d0c1" roughness={0.84} />
            </mesh>
            <group ref={rightElbowRef} position={[0, -0.29, 0]}>
              <mesh>
                <sphereGeometry args={[0.05, 8, 8]} />
                <meshStandardMaterial color="#d3c9b9" roughness={0.84} />
              </mesh>
              <mesh position={[0, -0.13, 0]}>
                <cylinderGeometry args={[0.05, 0.04, 0.26, 10]} />
                <meshStandardMaterial color="#d3c9b9" roughness={0.84} />
              </mesh>
              {/* Ribbed Cuff */}
              <mesh position={[0, -0.245, 0]}>
                <cylinderGeometry args={[0.042, 0.039, 0.038, 10]} />
                <meshStandardMaterial color="#c6bba8" roughness={0.88} />
              </mesh>
              {/* Hand */}
              <mesh position={[0, -0.295, -0.01]}>
                <boxGeometry args={[0.048, 0.088, 0.064]} />
                <meshStandardMaterial color="#d5a888" roughness={0.64} />
              </mesh>

              {/* Handheld Warm Brass Fanous Lantern (carried ashore on the Corniche) */}
              {mode === "walking" && (
                <group position={[0, -0.44, -0.02]} rotation={[-0.95, 0, 0]}>
                  <mesh position={[0, 0.13, 0]}>
                    <coneGeometry args={[0.085, 0.07, 6]} />
                    <meshStandardMaterial color="#b48f4e" roughness={0.35} metalness={0.82} />
                  </mesh>
                  <mesh position={[0, 0.01, 0]}>
                    <cylinderGeometry args={[0.055, 0.048, 0.15, 8]} />
                    <meshStandardMaterial
                      color="#ffd594"
                      emissive="#ff9f3f"
                      emissiveIntensity={2.3}
                      toneMapped={false}
                      roughness={0.2}
                    />
                  </mesh>
                  <mesh position={[0, -0.08, 0]}>
                    <cylinderGeometry args={[0.07, 0.06, 0.035, 8]} />
                    <meshStandardMaterial color="#b48f4e" roughness={0.35} metalness={0.82} />
                  </mesh>
                </group>
              )}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
