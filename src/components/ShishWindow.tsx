import React, { useState, useRef, useEffect, useCallback, memo } from "react";
import { Html, Text } from "@react-three/drei";
import { useSpring, a, type SpringValue } from "@react-spring/three";
import { a as aWeb } from "@react-spring/web";
import * as THREE from "three";
import { shishSound } from "../utils/audio";

interface ShishWindowProps {
  position: [number, number, number];
  title: string;
  width?: number;
  height?: number;
  scale?: number | [number, number, number];
  featured?: boolean;
  children: React.ReactNode;
}

const AnimatedText = a(Text);

// Shared unit geometries & Oiled Espresso-Walnut / Aged Brass / Limestone Casing materials
const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const UNIT_CYL = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);

const MAT_HITBOX = new THREE.MeshBasicMaterial({
  transparent: true,
  opacity: 0,
  depthWrite: false,
});
const MAT_CASING = new THREE.MeshStandardMaterial({
  color: "#161920",
  roughness: 0.78,
  metalness: 0.14,
});
const MAT_SILL = new THREE.MeshStandardMaterial({
  color: "#23262f",
  roughness: 0.72,
  metalness: 0.16,
});
const MAT_RECESS_DARK = new THREE.MeshStandardMaterial({
  color: "#0b0d12",
  roughness: 0.92,
  metalness: 0.05,
});
const MAT_INTERIOR_GLOW = new THREE.MeshStandardMaterial({
  color: "#2b1c0e",
  emissive: "#d98b32",
  emissiveIntensity: 0.55,
  roughness: 0.85,
});
const MAT_FRAME = new THREE.MeshStandardMaterial({
  color: "#1c130d",
  roughness: 0.68,
  metalness: 0.1,
});
const MAT_PANEL = new THREE.MeshStandardMaterial({
  color: "#281b13",
  roughness: 0.64,
  metalness: 0.12,
});
const MAT_PANEL_FEATURED = new THREE.MeshStandardMaterial({
  color: "#3d2d18",
  roughness: 0.5,
  metalness: 0.42,
});
const MAT_SLAT = new THREE.MeshStandardMaterial({
  color: "#3b281c",
  roughness: 0.58,
  metalness: 0.08,
});
const MAT_BRASS = new THREE.MeshStandardMaterial({
  color: "#c9a96e",
  roughness: 0.34,
  metalness: 0.82,
});
const MAT_NAMEPLATE = new THREE.MeshStandardMaterial({
  color: "#0c1018",
  roughness: 0.55,
  metalness: 0.25,
});

const SLAT_INDICES = [0, 1, 2, 3, 4, 5, 6];

interface MechanicalShutterProps {
  side: "left" | "right";
  width: number;
  height: number;
  featured: boolean;
  slatAngle: SpringValue<number>;
}

// Mechanically articulated Egyptian Shish shutter leaf with real stiles, pivoting louver slats,
// brass barrel hinges, brass astragal meeting trim, and latch handle.
const MechanicalShutterLeaf = memo(function MechanicalShutterLeaf({
  side,
  width,
  height,
  featured,
  slatAngle,
}: MechanicalShutterProps) {
  const leafW = width / 2 - 0.08;
  const stileW = 0.58;
  const railH = 0.62;
  const innerW = Math.max(1, leafW - stileW * 2);
  const innerH = Math.max(1, height - railH * 2);
  const slatStep = innerH / (SLAT_INDICES.length + 0.5);
  const isLeft = side === "left";
  const hingeX = isLeft ? -leafW / 2 + 0.08 : leafW / 2 - 0.08;
  const latchX = isLeft ? leafW / 2 - 0.34 : -leafW / 2 + 0.34;
  const astragalX = isLeft ? leafW / 2 - 0.04 : -leafW / 2 + 0.04;

  return (
    <group>
      {/* Top & Bottom Horizontal Rails */}
      <mesh
        geometry={UNIT_BOX}
        material={featured ? MAT_PANEL_FEATURED : MAT_FRAME}
        position={[0, height / 2 - railH / 2, 0]}
        scale={[leafW, railH, 0.48]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={featured ? MAT_PANEL_FEATURED : MAT_FRAME}
        position={[0, -height / 2 + railH / 2, 0]}
        scale={[leafW, railH, 0.48]}
      />

      {/* Left & Right Vertical Stiles */}
      <mesh
        geometry={UNIT_BOX}
        material={featured ? MAT_PANEL_FEATURED : MAT_FRAME}
        position={[-leafW / 2 + stileW / 2, 0, 0]}
        scale={[stileW, height, 0.48]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={featured ? MAT_PANEL_FEATURED : MAT_FRAME}
        position={[leafW / 2 - stileW / 2, 0, 0]}
        scale={[stileW, height, 0.48]}
      />

      {/* Center Horizontal Mullion Bar */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_PANEL}
        position={[0, 0, 0.02]}
        scale={[innerW, 0.46, 0.42]}
      />

      {/* Mechanically Pivoting Wooden Louver Slats (tilt open dynamically via spring) */}
      {SLAT_INDICES.map((i) => {
        const y = -innerH / 2 + slatStep * (i + 0.75);
        return (
          <a.mesh
            key={i}
            geometry={UNIT_BOX}
            material={MAT_SLAT}
            position={[0, y, 0.08]}
            rotation-x={slatAngle}
            scale={[innerW - 0.12, 0.62, 0.14]}
          />
        );
      })}

      {/* Aged-Brass Barrel Hinges (top & bottom outer edge) */}
      {[-height * 0.32, height * 0.32].map((hy) => (
        <mesh
          key={hy}
          geometry={UNIT_CYL}
          material={MAT_BRASS}
          position={[hingeX, hy, 0.24]}
          scale={[0.22, 0.9, 0.22]}
        />
      ))}

      {/* Brass Astragal Meeting Stile Trim (center seam) */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_BRASS}
        position={[astragalX, 0, 0.26]}
        scale={[0.08, height - 0.3, 0.08]}
      />

      {/* Brass Latch Handle Pull */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_BRASS}
        position={[latchX, 0, 0.34]}
        scale={[0.14, 0.85, 0.16]}
      />
    </group>
  );
});

export default function ShishWindow({
  position,
  title,
  width = 16,
  height = 10,
  scale = 0.8,
  featured = false,
  children,
}: ShishWindowProps) {
  const [open, setOpen] = useState(false);
  const [htmlMounted, setHtmlMounted] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openWindow = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setHtmlMounted(true);
    setOpen((prev) => {
      if (!prev) shishSound.playOpen();
      return true;
    });
  }, []);

  const scheduleClose = useCallback(() => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setOpen((prev) => {
        if (prev) shishSound.playClose();
        return false;
      });
    }, 280);
  }, []);

  const handleToggleClick = useCallback(() => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        setHtmlMounted(true);
        shishSound.playOpen();
      } else {
        shishSound.playClose();
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  // Two-stage mechanical feel: louvers tilt open (slatAngle) + heavy hardwood doors swing smoothly on hinges
  const { doorAngle, slatAngle, contentOpacity, cardZ, cardScale } = useSpring({
    doorAngle: open ? Math.PI * 0.53 : 0,
    slatAngle: open ? 0.22 : -0.44,
    contentOpacity: open ? 1 : 0,
    cardZ: open ? 9.5 : -1,
    cardScale: open ? 1.16 : 0.9,
    config: { mass: 1.35, tension: 120, friction: 18 },
    onRest: () => {
      if (!open) setHtmlMounted(false);
    },
  });

  const scaleVector: [number, number, number] = Array.isArray(scale)
    ? scale
    : [scale, scale, scale];

  return (
    <group
      position={position}
      scale={scaleVector}
      onPointerEnter={(e) => {
        e.stopPropagation();
        openWindow();
      }}
      onPointerLeave={(e) => {
        e.stopPropagation();
        scheduleClose();
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleToggleClick();
      }}
    >
      {/* 1. Precision Hitbox wrapping shutters + inlaid nameplate bar (0% neighbor overlap) */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_HITBOX}
        position={[0, 0, 0.55]}
        scale={[width * 1.02, height * 1.04, 1.5]}
      />

      {/* 2. Architectural Masonry Window Surround: Top Lintel Cornice, Bottom Projecting Sill & Side Jambs */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_CASING}
        position={[0, height / 2 + 0.42, 0.25]}
        scale={[width + 1.5, 0.72, 1.15]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={MAT_SILL}
        position={[0, -height / 2 - 0.36, 0.45]}
        scale={[width + 1.8, 0.62, 1.55]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={MAT_CASING}
        position={[-width / 2 - 0.35, 0, 0.15]}
        scale={[0.58, height + 0.5, 0.95]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={MAT_CASING}
        position={[width / 2 + 0.35, 0, 0.15]}
        scale={[0.58, height + 0.5, 0.95]}
      />

      {/* 3. Warm Lit Interior Chamber Recess (subtle amber glow peeks between slats) */}
      <mesh
        geometry={UNIT_BOX}
        material={MAT_RECESS_DARK}
        position={[0, 0, -0.35]}
        scale={[width, height, 0.35]}
      />
      <mesh
        geometry={UNIT_BOX}
        material={MAT_INTERIOR_GLOW}
        position={[0, 0, -0.14]}
        scale={[width - 1.0, height - 1.0, 0.08]}
      />

      {/* 4. Left Mechanically Hinged Shutter Leaf */}
      <a.group
        position={[-width / 2, 0, 0.52]}
        rotation-y={doorAngle.to((ang: number) => -ang)}
      >
        <group position={[width / 4, 0, 0]}>
          <MechanicalShutterLeaf
            side="left"
            width={width}
            height={height}
            featured={featured}
            slatAngle={slatAngle}
          />
        </group>
      </a.group>

      {/* 5. Right Mechanically Hinged Shutter Leaf */}
      <a.group position={[width / 2, 0, 0.52]} rotation-y={doorAngle}>
        <group position={[-width / 4, 0, 0]}>
          <MechanicalShutterLeaf
            side="right"
            width={width}
            height={height}
            featured={featured}
            slatAngle={slatAngle}
          />
        </group>
      </a.group>

      {/* 6. Inlaid Architectural Brass Nameplate Bar (fades smoothly as shutters part) */}
      <a.group
        position={[0, 0, 1.05]}
        scale={contentOpacity.to((o: number) => Math.max(0.001, 1 - o * 1.8))}
      >
        <mesh
          geometry={UNIT_BOX}
          material={MAT_BRASS}
          position={[0, 0, -0.02]}
          scale={[Math.min(width - 2.2, title.length * 0.92 + 2.8), 2.15, 0.08]}
        />
        <mesh
          geometry={UNIT_BOX}
          material={MAT_NAMEPLATE}
          position={[0, 0, 0.02]}
          scale={[Math.min(width - 2.4, title.length * 0.92 + 2.55), 1.92, 0.08]}
        />
      </a.group>

      <AnimatedText
        position={[0, 0, 1.15]}
        anchorX="center"
        anchorY="middle"
        color={featured ? "#e5cfa0" : "#f2ece1"}
        fontSize={1.08}
        letterSpacing={0.14}
        fillOpacity={contentOpacity.to((o: number) => Math.max(0, 1 - o * 2.4))}
      >
        {title}
      </AnimatedText>

      {/* 7. Conditional Midnight Obsidian Exhibition Plaque */}
      {htmlMounted && (
        <a.group position-z={cardZ} scale={cardScale}>
          <Html
            position={[0, 0, 0]}
            transform
            center
            occlude="blending"
            zIndexRange={open ? [200, 100] : [50, 0]}
            pointerEvents={open ? "auto" : "none"}
          >
            <aWeb.div
              style={{
                opacity: contentOpacity,
                pointerEvents: open ? "auto" : "none",
                userSelect: "none",
                boxSizing: "border-box",
              }}
              onMouseEnter={openWindow}
              onMouseLeave={scheduleClose}
            >
              {children}
            </aWeb.div>
          </Html>
        </a.group>
      )}
    </group>
  );
}
