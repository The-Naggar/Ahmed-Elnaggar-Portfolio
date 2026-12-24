import { useEffect } from "react";
import { useGLTF, useTexture, Stars, Clone } from "@react-three/drei";
import * as THREE from "three";
import ShishWindow from "../components/ShishWindow";
import InfoCard from "../components/InfoCard";
import { OVERVIEW_DATA } from "../data/portfolioData";
import { calibrateBuildingMaterial } from "../utils/prepareBuilding2";

const BUILDING_PATH = "/3d-models/building_1.glb";
const SIGN_TEXTURE_PATH = "/overview-sign.webp";

export default function OverviewScene() {
  const { scene } = useGLTF(BUILDING_PATH);
  const vintageSignTexture = useTexture(SIGN_TEXTURE_PATH, (texture) => {
    if (Array.isArray(texture)) {
      texture.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
    } else {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  });

  useEffect(() => {
    calibrateBuildingMaterial(scene, 0.74, 0.08, true);
  }, [scene]);

  return (
    <>
      <color attach="background" args={["#02050d"]} />

      <Stars
        radius={200}
        depth={60}
        count={1800}
        factor={3.4}
        saturation={0.35}
        fade
        speed={0.55}
      />

      {/* Nocturnal Architectural Chiaroscuro Rig */}
      <hemisphereLight args={["#36527a", "#1c120a", 0.38]} />
      <directionalLight position={[18, -12, 34]} intensity={2.1} color="#ffb969" />
      <directionalLight position={[-32, 48, 14]} intensity={1.15} color="#a9c6eb" />
      <pointLight
        position={[0, 26, 22]}
        intensity={28}
        distance={95}
        color="#ff9f45"
        decay={1.8}
      />

      {/* 3D Building Facade */}
      <group position={[-18, -27, -8.36]}>
        <group position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <Clone object={scene} scale={[0.38, 0.38, 0.38]} />
        </group>
      </group>

      {/* Rooftop Architectural Signboard covering original rooftop billboard completely */}
      <mesh position={[-0.13, 48.5, 30]} rotation={[0, 0, 0]}>
        <planeGeometry args={[22.8, 3.8]} />
        <meshStandardMaterial
          map={vintageSignTexture}
          roughness={0.48}
          metalness={0.14}
        />
      </mesh>

      {/* Window 1: Identity */}
      <ShishWindow position={[-10.2, 44.0, 15]} title="WHO AM I">
        <InfoCard title={OVERVIEW_DATA.name} eyebrow="01 · IDENTITY">
          <p style={{ margin: "0 0 12px 0", color: "#a69f93", fontSize: "14px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {OVERVIEW_DATA.location}
          </p>
          <p style={{ margin: 0 }}>{OVERVIEW_DATA.bio}</p>
        </InfoCard>
      </ShishWindow>

      {/* Window 2: Education */}
      <ShishWindow position={[10.2, 44.0, 15]} title="EDUCATION">
        <InfoCard title={OVERVIEW_DATA.education.institution} eyebrow="01 · ACADEMICS">
          <p style={{ margin: "0 0 6px 0", fontWeight: 500, color: "#f2ece1" }}>
            {OVERVIEW_DATA.education.degree}
          </p>
          <p style={{ margin: "0 0 16px 0", color: "#a69f93", fontSize: "14px" }}>
            {OVERVIEW_DATA.education.period}
          </p>
          <div style={{ borderLeft: "1px solid rgba(201, 169, 110, 0.45)", paddingLeft: "14px" }}>
            <p style={{ margin: "0 0 4px 0", color: "#e5cfa0", fontWeight: 500 }}>
              {OVERVIEW_DATA.education.honorTitle}
            </p>
            <p style={{ margin: 0, fontSize: "14px", color: "#a69f93" }}>
              {OVERVIEW_DATA.education.honorDetail}
            </p>
          </div>
        </InfoCard>
      </ShishWindow>

      {/* Window 3: Contact */}
      <ShishWindow position={[0, 35.2, 15]} title="GET IN TOUCH">
        <InfoCard title="Direct Correspondence" eyebrow="01 · CONTACT">
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px" }}>
            {OVERVIEW_DATA.contacts.map((contact, idx) => (
              <a
                key={contact.label}
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#f2ece1",
                  textDecoration: "none",
                  borderBottom:
                    idx < OVERVIEW_DATA.contacts.length - 1
                      ? "1px solid rgba(201, 169, 110, 0.16)"
                      : "none",
                  paddingBottom: idx < OVERVIEW_DATA.contacts.length - 1 ? "10px" : 0,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e5cfa0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#f2ece1")}
              >
                <span style={{ color: "#c9a96e", fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  {contact.label}
                </span>
                <span>{contact.value}</span>
              </a>
            ))}
          </div>
        </InfoCard>
      </ShishWindow>
    </>
  );
}

useGLTF.preload(BUILDING_PATH);
