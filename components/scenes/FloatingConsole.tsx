"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import PS5Model from "./PS5Model";
import DualSenseModel from "./DualSenseModel";

type Variant = "console" | "controller";

/**
 * Small, cheap 3D accent dropped into page sections (About, Gaming Hub, etc.)
 * to reinforce the "reactive 3D" requirement without the cost of a full
 * lighting rig. No orbit controls here — these are decorative, not the
 * interactive centerpiece (that's SplashScene).
 *
 * Pair with a parent element that has a framer-motion `style={{ y }}`
 * scroll-parallax transform (see app/page.tsx) for the "floating/rotating
 * 3D consoles in sections" requirement.
 */
export default function FloatingConsole({
  variant = "console",
  className = "",
}: {
  variant?: Variant;
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[3, 3, 3]} intensity={1.6} color="#ffffff" />
          <pointLight position={[-3, -1, -2]} intensity={1.4} color="#00bfff" />
          <Environment preset="city" />
          <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1.2}>
            {variant === "console" ? (
              <PS5Model scale={0.45} />
            ) : (
              <DualSenseModel scale={0.6} />
            )}
          </Float>
        </Suspense>
      </Canvas>
    </div>
  );
}
