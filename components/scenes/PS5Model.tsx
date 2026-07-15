"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import type { Group } from "three";

/**
 * Procedural stand-in for the PS5 console.
 * See lib/3d-model-instructions.md to swap this for the licensed Sketchfab GLB.
 *
 * Silhouette approach: two tall, slightly-bowed white "blade" panels
 * flanking a black glossy center spine, seated on a small stand —
 * the console's most recognizable feature from any angle.
 */
export default function PS5Model({
  scale = 1,
  ...props
}: { scale?: number } & JSX.IntrinsicElements["group"]) {
  const group = useRef<Group>(null);

  // Gentle continuous rotation so the console reads as a real object
  // sitting under studio light, not a static render.
  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
    }
  });

  return (
    <group ref={group} scale={scale} {...props}>
      {/* Black center spine — glossy, high clearcoat like the real unit */}
      <RoundedBox args={[0.55, 3.2, 0.5]} radius={0.08} smoothness={6} position={[0, 0, 0]}>
        <meshPhysicalMaterial
          color="#0d0d10"
          roughness={0.15}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </RoundedBox>

      {/* Left white blade panel — bowed outward */}
      <group rotation={[0, 0, THREE.MathUtils.degToRad(9)]} position={[-0.62, 0.1, 0]}>
        <RoundedBox args={[0.75, 3.6, 0.42]} radius={0.14} smoothness={6}>
          <meshPhysicalMaterial color="#f5f7fa" roughness={0.25} metalness={0.05} clearcoat={0.6} />
        </RoundedBox>
      </group>

      {/* Right white blade panel — mirrored bow */}
      <group rotation={[0, 0, THREE.MathUtils.degToRad(-9)]} position={[0.62, -0.1, 0]}>
        <RoundedBox args={[0.75, 3.6, 0.42]} radius={0.14} smoothness={6}>
          <meshPhysicalMaterial color="#f5f7fa" roughness={0.25} metalness={0.05} clearcoat={0.6} />
        </RoundedBox>
      </group>

      {/* Signature blue light bar glowing through the seam */}
      <RoundedBox args={[0.06, 3.0, 0.44]} radius={0.02} smoothness={4} position={[0, 0, 0.02]}>
        <meshStandardMaterial
          color="#00bfff"
          emissive="#00bfff"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </RoundedBox>

      {/* Stand / base */}
      <Cylinder args={[0.55, 0.62, 0.14, 32]} position={[0, -1.85, 0]}>
        <meshPhysicalMaterial color="#111318" roughness={0.35} metalness={0.4} />
      </Cylinder>
    </group>
  );
}
