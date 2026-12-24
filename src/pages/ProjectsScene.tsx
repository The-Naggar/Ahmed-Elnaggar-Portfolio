import { useEffect } from "react";
import { useGLTF, useTexture, Stars, Clone } from "@react-three/drei";
import * as THREE from "three";
import ShishWindow from "../components/ShishWindow";
import InfoCard from "../components/InfoCard";
import { PROJECTS_DATA } from "../data/portfolioData";
import { prepareBuilding2Scene } from "../utils/prepareBuilding2";

const BUILDING_2_PATH = "/3d-models/building_2.glb";
const SIGN_TEXTURE_PATH = "/projects-sign.webp";

function GitHubLink({ url }: { url: string }) {
  return (
    <div
      style={{
        marginTop: "14px",
        paddingTop: "12px",
        borderTop: "1px solid rgba(201, 169, 110, 0.2)",
      }}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "#c9a96e",
          textDecoration: "none",
          fontSize: "11.5px",
          fontWeight: 500,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          transition: "color 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#e5cfa0")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#c9a96e")}
      >
        <span>View Repository</span>
        <span>↗</span>
      </a>
    </div>
  );
}

export default function ProjectsScene() {
  const { scene } = useGLTF(BUILDING_2_PATH);

  const signTexture = useTexture(SIGN_TEXTURE_PATH, (texture) => {
    if (Array.isArray(texture)) {
      texture.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
    } else {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  });

  useEffect(() => {
    prepareBuilding2Scene(scene);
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

      {/* 3D Building 2 Facade */}
      <group position={[-20, 14, -3.5]}>
        <group rotation={[0, -Math.PI / 2, 0]}>
          <Clone object={scene} scale={[19, 19, 19]} />
        </group>
      </group>

      {/* Flush Roof Signboard (clears top HUD bar cleanly) */}
      <mesh position={[0, 52.0, 15.16]}>
        <planeGeometry args={[36, 4.6]} />
        <meshStandardMaterial
          map={signTexture}
          roughness={0.55}
          metalness={0.12}
        />
      </mesh>

      {/* 9 Project Shish Windows (Symmetrical 3x3 Facade Grid centered on X=0) */}
      <group name="projects-windows-container">
        {PROJECTS_DATA.map((project) => (
          <ShishWindow
            key={project.id}
            position={project.position}
            title={project.windowTitle}
            width={16}
            height={8}
            scale={0.7}
            featured={project.featured}
          >
            <InfoCard
              title={project.title}
              eyebrow={project.badge ?? project.subtitle}
              compact={Boolean(project.metrics)}
            >
              <p style={{ margin: "0 0 12px 0" }}>{project.description}</p>

              {project.metrics && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    margin: "0 0 14px 0",
                    borderTop: "1px solid rgba(201, 169, 110, 0.24)",
                    borderBottom: "1px solid rgba(201, 169, 110, 0.24)",
                    background: "rgba(201, 169, 110, 0.03)",
                  }}
                >
                  {project.metrics.map((m, idx) => (
                    <div
                      key={m.label}
                      style={{
                        textAlign: "center",
                        padding: "9px 6px",
                        borderRight:
                          idx < project.metrics!.length - 1
                            ? "1px solid rgba(201, 169, 110, 0.16)"
                            : "none",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: "'Cormorant Garamond', Georgia, serif",
                          fontSize: "21px",
                          fontWeight: 500,
                          color: "#e5cfa0",
                          lineHeight: 1.15,
                        }}
                      >
                        {m.value}
                      </div>
                      <div
                        style={{
                          fontSize: "9.5px",
                          color: "#a69f93",
                          textTransform: "uppercase",
                          letterSpacing: "0.18em",
                          marginTop: "3px",
                        }}
                      >
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginBottom: "12px",
                }}
              >
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      padding: "3px 9px",
                      borderRadius: "2px",
                      fontSize: "12px",
                      color: "#e5cfa0",
                      background: "rgba(201, 169, 110, 0.06)",
                      border: "1px solid rgba(201, 169, 110, 0.24)",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <p style={{ margin: 0, fontSize: "13.5px", color: "#a69f93", lineHeight: 1.6 }}>
                <strong style={{ color: "#f2ece1", fontWeight: 500 }}>Key Result:</strong>{" "}
                {project.highlight}
              </p>
              <GitHubLink url={project.githubUrl} />
            </InfoCard>
          </ShishWindow>
        ))}
      </group>
    </>
  );
}

useGLTF.preload(BUILDING_2_PATH);
