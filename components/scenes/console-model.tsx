"use client";

import { useMemo } from "react";
import { RoundedBox, Cylinder } from "@react-three/drei";
import * as THREE from "three";

/**
 * Realistic procedural console.
 * Upgrades over the earlier flat-box version:
 *  - RoundedBox bevels on every panel (real consoles have almost no hard edges)
 *  - A visible disc-slot groove on the black spine
 *  - A grid of vent slats on the rear face (the detail that reads as "real"
 *    from any angle, especially the 3/4 view the splash camera favors)
 *  - Two-tone materials: matte-soft white blades, glossy black spine,
 *    brushed-metal stand
 *  - No internal rotation — this is meant to sit inside a parent <Float>,
 *    so it stays purely presentational.
 */
export function ConsoleModel(props: JSX.IntrinsicElements["group"]) {
  const vents = useMemo(() => {
    const rows = 6;
    const cols = 3;
    const items: { x: number; y: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        items.push({ x: (c - (cols - 1) / 2) * 0.09, y: 1.2 - r * 0.16 });
      }
    }
    return items;
  }, []);

  return (
    <group {...props}>
      {/* ── Black glossy spine (center) ───────────────────── */}
      <RoundedBox args={[0.58, 3.3, 0.52]} radius={0.1} smoothness={8}>
        <meshPhysicalMaterial
          color="#0c0c10"
          roughness={0.12}
          metalness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </RoundedBox>

      {/* Disc slot groove */}
      <RoundedBox args={[0.02, 1.1, 0.4]} radius={0.01} smoothness={4} position={[0.3, 0.6, 0]}>
        <meshStandardMaterial color="#000000" roughness={0.9} />
      </RoundedBox>

      {/* Vent slats — rear face detail */}
      <group position={[0, 0, -0.27]}>
        {vents.map((v, i) => (
          <RoundedBox key={i} args={[0.06, 0.1, 0.02]} radius={0.01} smoothness={2} position={[v.x, v.y, 0]}>
            <meshStandardMaterial color="#050505" roughness={0.95} />
          </RoundedBox>
        ))}
      </group>

      {/* ── Left white blade, bowed outward ───────────────── */}
      <group rotation={[0, 0, THREE.MathUtils.degToRad(9)]} position={[-0.64, 0.12, 0]}>
        <RoundedBox args={[0.78, 3.7, 0.44]} radius={0.18} smoothness={8}>
          <meshPhysicalMaterial color="#f6f8fb" roughness={0.32} metalness={0.03} clearcoat={0.4} sheen={0.6} />
        </RoundedBox>
      </group>

      {/* ── Right white blade, mirrored bow ───────────────── */}
      <group rotation={[0, 0, THREE.MathUtils.degToRad(-9)]} position={[0.64, -0.12, 0]}>
        <RoundedBox args={[0.78, 3.7, 0.44]} radius={0.18} smoothness={8}>
          <meshPhysicalMaterial color="#f6f8fb" roughness={0.32} metalness={0.03} clearcoat={0.4} sheen={0.6} />
        </RoundedBox>
      </group>

      {/* Signature blue light seam, glowing through the gap between blades */}
      <RoundedBox args={[0.05, 3.1, 0.46]} radius={0.02} smoothness={4} position={[0, 0, 0.03]}>
        <meshStandardMaterial color="#00bfff" emissive="#00bfff" emissiveIntensity={2.6} toneMapped={false} />
      </RoundedBox>

      {/* Small status LED */}
      <Cylinder args={[0.025, 0.025, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]} position={[0, -1.4, 0.27]}>
        <meshStandardMaterial color="#00bfff" emissive="#00bfff" emissiveIntensity={3} toneMapped={false} />
      </Cylinder>

      {/* Brushed-metal stand */}
      <Cylinder args={[0.56, 0.64, 0.15, 40]} position={[0, -1.9, 0]}>
        <meshPhysicalMaterial color="#15171c" roughness={0.4} metalness={0.55} />
      </Cylinder>
      <Cylinder args={[0.62, 0.62, 0.02, 40]} position={[0, -1.98, 0]}>
        <meshPhysicalMaterial color="#0a0a0d" roughness={0.5} metalness={0.3} />
      </Cylinder>
    </group>
  );
}
