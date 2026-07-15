"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  Float,
  PresentationControls,
} from "@react-three/drei";
import PS5Model from "./PS5Model";
import DualSenseModel from "./DualSenseModel";

/**
 * The hero 3D stage shown on the full-screen splash.
 * - Central PS5, gently floating + auto-rotating
 * - One DualSense drifting to the left, one to the right, each with an
 *   independent idle tilt so the trio never looks robotically synced
 * - Drag to orbit (mouse or touch), scroll/pinch to zoom, both clamped
 *   to sane bounds so visitors can't spin the camera into the floor
 * - Realistic PBR lighting via drei's HDRI Environment + soft contact
 *   shadow plane for grounding, plus a key + rim light for that glossy
 *   showroom look
 */
export default function SplashScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0.4, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        {/* ── Lighting rig ───────────────────────────────── */}
        <ambientLight intensity={0.4} />
        <spotLight
          position={[4, 6, 5]}
          angle={0.35}
          penumbra={0.6}
          intensity={2.2}
          castShadow
          shadow-mapSize={[1024, 1024]}
          color="#ffffff"
        />
        {/* Blue rim light — reinforces brand accent on every edge */}
        <pointLight position={[-4, 1, -3]} intensity={3} color="#00bfff" />
        <pointLight position={[3, -2, -2]} intensity={1.2} color="#0080ff" />
        <Environment preset="city" />

        {/* ── Interactive orbit rig ──────────────────────── */}
        <PresentationControls
          global
          snap
          rotation={[0, 0, 0]}
          polar={[-0.25, 0.35]}
          azimuth={[-0.6, 0.6]}
          config={{ mass: 1, tension: 170, friction: 26 }}
        >
          {/* Center console */}
          <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.6}>
            <PS5Model scale={0.62} position={[0, 0.1, 0]} />
          </Float>

          {/* Left controller */}
          <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.9}>
            <DualSenseModel
              scale={0.55}
              tiltDirection={1}
              position={[-2.3, -0.6, 0.8]}
              rotation={[0.1, 0.5, 0.15]}
            />
          </Float>

          {/* Right controller */}
          <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.85}>
            <DualSenseModel
              scale={0.55}
              tiltDirection={-1}
              position={[2.3, -0.6, 0.8]}
              rotation={[0.1, -0.5, -0.15]}
            />
          </Float>
        </PresentationControls>

        <ContactShadows
          position={[0, -1.9, 0]}
          opacity={0.55}
          scale={12}
          blur={2.4}
          far={4}
          color="#00131a"
        />

        {/* Free-orbit fallback so drag-anywhere still feels natural
            on top of PresentationControls' snap-back behavior */}
        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={4}
          maxDistance={9}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.7}
          autoRotate={false}
        />
      </Suspense>
    </Canvas>
  );
}
