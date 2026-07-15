"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Sphere, Cylinder } from "@react-three/drei";
import type { Group } from "three";

/**
 * Procedural stand-in for the DualSense controller.
 * See lib/3d-model-instructions.md to swap this for the licensed Sketchfab GLB.
 *
 * Silhouette: central rounded body + two grip spheres + twin thumbstick
 * cylinders + a glowing blue light-bar strip across the top-front edge.
 */
export default function DualSenseModel({
  scale = 1,
  tiltDirection = 1,
  ...props
}: { scale?: number; tiltDirection?: 1 | -1 } & JSX.IntrinsicElements["group"]) {
  const group = useRef<Group>(null);
  const t0 = useRef(Math.random() * 10);

  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime + t0.current;
    // Subtle idle tilt + slow yaw — feels handheld, not mechanical
    group.current.rotation.z = Math.sin(t * 0.5) * 0.05 * tiltDirection;
    group.current.rotation.y += delta * 0.08 * tiltDirection;
  });

  return (
    <group ref={group} scale={scale} {...props}>
      {/* Main body */}
      <RoundedBox args={[1.9, 0.55, 0.9]} radius={0.22} smoothness={6}>
        <meshPhysicalMaterial color="#fafbfc" roughness={0.35} metalness={0.05} clearcoat={0.4} />
      </RoundedBox>

      {/* Center black touchpad strip */}
      <RoundedBox args={[0.7, 0.06, 0.55]} radius={0.06} smoothness={4} position={[0, 0.29, 0]}>
        <meshPhysicalMaterial color="#15161a" roughness={0.4} metalness={0.1} />
      </RoundedBox>

      {/* Blue light bar under the touchpad, front edge */}
      <RoundedBox args={[0.5, 0.03, 0.06]} radius={0.01} smoothness={4} position={[0, 0.29, 0.29]}>
        <meshStandardMaterial color="#00bfff" emissive="#00bfff" emissiveIntensity={2.5} toneMapped={false} />
      </RoundedBox>

      {/* Left grip */}
      <Sphere args={[0.32, 24, 24]} position={[-0.85, -0.18, 0]} scale={[0.9, 1.3, 1]}>
        <meshPhysicalMaterial color="#fafbfc" roughness={0.35} metalness={0.05} />
      </Sphere>

      {/* Right grip */}
      <Sphere args={[0.32, 24, 24]} position={[0.85, -0.18, 0]} scale={[0.9, 1.3, 1]}>
        <meshPhysicalMaterial color="#fafbfc" roughness={0.35} metalness={0.05} />
      </Sphere>

      {/* Thumbsticks */}
      <Cylinder args={[0.14, 0.14, 0.08, 24]} position={[-0.42, 0.32, 0.1]}>
        <meshPhysicalMaterial color="#1c1d22" roughness={0.5} />
      </Cylinder>
      <Cylinder args={[0.14, 0.14, 0.08, 24]} position={[0.15, 0.05, 0.15]}>
        <meshPhysicalMaterial color="#1c1d22" roughness={0.5} />
      </Cylinder>
    </group>
  );
}
