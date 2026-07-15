"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Cylinder, Sphere, Torus, Box } from "@react-three/drei";
import type { Group } from "three";

/**
 * Realistic procedural DualSense-style controller.
 * Upgrades over the earlier version:
 *  - Angled trigger bumps + shoulder buttons at the back
 *  - Concave thumbsticks with a textured rim (torus) instead of flat cylinders
 *  - Four face buttons (distinct colors, like the real symbol buttons)
 *  - A cross-shaped D-pad
 *  - Matte-textured grips vs. a glossier front face — the two-tone finish
 *    that makes the real controller instantly recognizable
 *  - Keeps its own idle float/tilt animation (NOT wrapped in a parent
 *    <Float>, so the motion lives here)
 */
export function ControllerModel({
  side = "left",
  scale = 0.55,
  ...props
}: { side?: "left" | "right"; scale?: number } & JSX.IntrinsicElements["group"]) {
  const group = useRef<Group>(null);
  const dir = side === "left" ? 1 : -1;
  const seed = useRef(Math.random() * 10);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime + seed.current;
    group.current.position.y = (props.position as number[] | undefined)?.[1] ?? -0.2;
    group.current.position.y += Math.sin(t * 1.4) * 0.14;
    group.current.rotation.z = Math.sin(t * 0.5) * 0.07 * dir;
    group.current.rotation.y = Math.sin(t * 0.3) * 0.15 + dir * 0.35;
  });

  const bodyMat = { color: "#f7f9fb", roughness: 0.38, metalness: 0.04, clearcoat: 0.35 };
  const gripMat = { color: "#e7ebef", roughness: 0.75, metalness: 0.02 }; // matte, textured-feel
  const darkMat = { color: "#17181c", roughness: 0.5, metalness: 0.1 };

  return (
    <group ref={group} scale={scale} {...props}>
      {/* Main face body */}
      <RoundedBox args={[1.95, 0.58, 0.92]} radius={0.26} smoothness={8}>
        <meshPhysicalMaterial {...bodyMat} />
      </RoundedBox>

      {/* Touchpad */}
      <RoundedBox args={[0.72, 0.05, 0.56]} radius={0.06} smoothness={4} position={[0, 0.3, 0]}>
        <meshPhysicalMaterial {...darkMat} />
      </RoundedBox>

      {/* Light bar under the pad's front lip */}
      <RoundedBox args={[0.52, 0.03, 0.05]} radius={0.01} smoothness={4} position={[0, 0.3, 0.3]}>
        <meshStandardMaterial color="#00bfff" emissive="#00bfff" emissiveIntensity={2.4} toneMapped={false} />
      </RoundedBox>

      {/* Matte side grips (textured feel via rougher material) */}
      <Sphere args={[0.33, 24, 24]} scale={[0.9, 1.35, 1]} position={[-0.86, -0.2, 0]}>
        <meshPhysicalMaterial {...gripMat} />
      </Sphere>
      <Sphere args={[0.33, 24, 24]} scale={[0.9, 1.35, 1]} position={[0.86, -0.2, 0]}>
        <meshPhysicalMaterial {...gripMat} />
      </Sphere>

      {/* Thumbsticks — concave dish + textured rim */}
      {[
        [-0.44, 0.33, 0.12],
        [0.16, 0.04, 0.18],
      ].map((pos, i) => (
        <group key={i} position={pos as [number, number, number]}>
          <Cylinder args={[0.145, 0.145, 0.09, 24]}>
            <meshPhysicalMaterial {...darkMat} />
          </Cylinder>
          <Sphere args={[0.1, 16, 16]} position={[0, 0.05, 0]} scale={[1, 0.4, 1]}>
            <meshPhysicalMaterial color="#0a0a0c" roughness={0.6} />
          </Sphere>
          <Torus args={[0.145, 0.012, 8, 24]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}>
            <meshStandardMaterial color="#2a2b30" roughness={0.6} />
          </Torus>
        </group>
      ))}

      {/* Face buttons — triangle / circle / cross / square, PlayStation-accurate colors */}
      <group position={[0.62, 0.22, 0.24]}>
        {[
          { pos: [0, 0.14, 0], color: "#7fd7c4" },   // triangle — teal
          { pos: [0.14, 0, 0], color: "#f28fa0" },    // circle — red/pink
          { pos: [0, -0.14, 0], color: "#7fb3e0" },   // cross — blue
          { pos: [-0.14, 0, 0], color: "#c9a6e0" },   // square — pink/violet
        ].map((b, i) => (
          <Cylinder key={i} args={[0.045, 0.045, 0.02, 16]} rotation={[Math.PI / 2, 0, 0]} position={b.pos as [number, number, number]}>
            <meshStandardMaterial color={b.color} roughness={0.4} />
          </Cylinder>
        ))}
      </group>

      {/* D-pad — cross shape from two thin boxes */}
      <group position={[-0.62, 0.22, 0.24]}>
        <Box args={[0.22, 0.02, 0.08]}>
          <meshPhysicalMaterial {...darkMat} />
        </Box>
        <Box args={[0.08, 0.02, 0.22]}>
          <meshPhysicalMaterial {...darkMat} />
        </Box>
      </group>

      {/* Shoulder buttons (L1/R1) */}
      <RoundedBox args={[0.42, 0.06, 0.16]} radius={0.02} smoothness={4} position={[-0.55, 0.15, -0.42]} rotation={[0.35, 0, 0]}>
        <meshPhysicalMaterial {...darkMat} />
      </RoundedBox>
      <RoundedBox args={[0.42, 0.06, 0.16]} radius={0.02} smoothness={4} position={[0.55, 0.15, -0.42]} rotation={[0.35, 0, 0]}>
        <meshPhysicalMaterial {...darkMat} />
      </RoundedBox>

      {/* Angled trigger bumps (L2/R2) below the shoulder buttons */}
      <RoundedBox args={[0.38, 0.22, 0.1]} radius={0.05} smoothness={4} position={[-0.55, -0.02, -0.5]} rotation={[0.6, 0, 0]}>
        <meshPhysicalMaterial {...bodyMat} />
      </RoundedBox>
      <RoundedBox args={[0.38, 0.22, 0.1]} radius={0.05} smoothness={4} position={[0.55, -0.02, -0.5]} rotation={[0.6, 0, 0]}>
        <meshPhysicalMaterial {...bodyMat} />
      </RoundedBox>
    </group>
  );
}
