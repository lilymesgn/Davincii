"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Sparkles, Float, ContactShadows } from "@react-three/drei";
import { Suspense, useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { ConsoleModel } from "./scenes/console-model";
import { ControllerModel } from "./scenes/controller-model";

const STORAGE_KEY = "davinci_splash_seen_v1";
const AUTO_DISMISS_MS = 8000;

/**
 * Camera rig that lives inside the Canvas. On `active`, it dollies the
 * camera backward and widens the FOV every frame — a real 3D "pull away"
 * rather than a CSS scale trick, so parallax between the console and the
 * two controllers actually sells the motion. Calls `onDone` once, then
 * goes quiet.
 */
function ZoomOutRig({ active, onDone }: { active: boolean; onDone: () => void }) {
  const { camera } = useThree();
  const done = useRef(false);

  useFrame((_, delta) => {
    if (!active || done.current) return;
    camera.position.z += delta * 13;
    camera.position.y += delta * 2.2;
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, 70, delta * 2.2);
      camera.updateProjectionMatrix();
    }
    if (camera.position.z > 20) {
      done.current = true;
      onDone();
    }
  });

  return null;
}

/**
 * Full-screen immersive 3D splash.
 *  - Realistic console (floats + tilts via parent <Float>)
 *  - Two realistic controllers, left/right, each with their own idle
 *    float + tilt animation baked into ControllerModel
 *  - Orbit / zoom controls (disabled once exit starts)
 *  - Sparkles + spotlight glow + environment lighting
 *  - Auto-transition after ~8s, or via CTA
 *  - On exit: a genuine 3D camera dolly-out (ZoomOutRig) plays first,
 *    the UI fades early so it doesn't look frozen mid-dolly, then the
 *    whole splash cross-fades away to reveal the site underneath.
 *  - Self-contained localStorage skip: returns visitors go straight to
 *    the site without needing a parent to manage `onEnter`/visibility.
 */
export function SplashScreen({ onEnter }: { onEnter?: () => void }) {
  const [visible, setVisible] = useState<boolean | null>(null);
  const [logoIn, setLogoIn] = useState(false);
  const [exiting, setExiting] = useState(false); // camera is dollying out
  const [uiHidden, setUiHidden] = useState(false); // logo/button faded early, before DOM unmount

  useEffect(() => {
    const seen = typeof window !== "undefined" && localStorage.getItem(STORAGE_KEY);
    setVisible(!seen);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t1 = setTimeout(() => setLogoIn(true), 1200);
    const t2 = setTimeout(() => beginExit(), AUTO_DISMISS_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const beginExit = useCallback(() => {
    setExiting((already) => {
      if (already) return already;
      setUiHidden(true); // fade logo/button immediately, camera pull-back starts same frame
      return true;
    });
  }, []);

  const handleZoomDone = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "1");
    setVisible(false); // triggers AnimatePresence exit on the outer wrapper
  }, []);

  if (visible === null) return null;

  return (
    <AnimatePresence onExitComplete={onEnter}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-[#05070d]"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(0,191,255,0.25), transparent 60%), radial-gradient(circle at 20% 80%, rgba(0,120,255,0.15), transparent 55%)",
            }}
          />
          <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0.3, 6], fov: 42 }} gl={{ antialias: true }}>
            <color attach="background" args={["#05070d"]} />
            <fog attach="fog" args={["#05070d", 8, 18]} />
            <ambientLight intensity={0.35} />
            <spotLight position={[5, 8, 5]} angle={0.4} penumbra={1} intensity={2} castShadow color="#00BFFF" />
            <spotLight position={[-6, 4, 2]} angle={0.5} penumbra={1} intensity={1.2} color="#7fdbff" />
            <pointLight position={[0, -2, 3]} intensity={0.6} color="#00BFFF" />
            <Suspense fallback={null}>
              <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
                <ConsoleModel />
              </Float>
              <ControllerModel side="left" position={[-2.6, -0.2, 0.6]} />
              <ControllerModel side="right" position={[2.6, -0.2, 0.6]} />
              <Sparkles count={80} scale={[10, 6, 6]} size={2.5} speed={0.4} color="#00BFFF" />
              <ContactShadows position={[0, -1.9, 0]} opacity={0.55} scale={12} blur={2.6} far={4} />
              <Environment preset="city" />
            </Suspense>
            {/* Orbit is disabled once the exit sequence starts so the user
                can't fight the dolly-out mid-transition. */}
            <OrbitControls enablePan={false} minDistance={4} maxDistance={9} enableDamping enabled={!exiting} />
            <ZoomOutRig active={exiting} onDone={handleZoomDone} />
          </Canvas>

          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-10">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: uiHidden ? 0 : 1, y: 0 }}
              transition={{ delay: uiHidden ? 0 : 0.4, duration: uiHidden ? 0.35 : 0.6 }}
              className="text-xs tracking-[0.4em] text-white/60 uppercase"
            >
              PlayStation . Gaming · Electronics
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }}
              animate={
                uiHidden
                  ? { opacity: 0, scale: 1.06, filter: "blur(6px)" }
                  : logoIn
                  ? { opacity: 1, scale: 1, filter: "blur(0px)" }
                  : {}
              }
              transition={{ duration: uiHidden ? 0.4 : 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <h1
                className="font-display font-extrabold text-white text-6xl md:text-8xl leading-none"
                style={{ textShadow: "0 0 40px rgba(0,191,255,0.5)" }}
              >
                DaVinci
              </h1>
              <p className="mt-3 text-white/70 tracking-widest text-sm">EST. STORE OF PLAY</p>
            </motion.div>
            <motion.button
              onClick={beginExit}
              initial={{ opacity: 0, y: 20 }}
              animate={uiHidden ? { opacity: 0, y: -10 } : logoIn ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: uiHidden ? 0 : 0.5, duration: uiHidden ? 0.3 : 0.6 }}
              className="pointer-events-auto group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 backdrop-blur px-7 py-3 text-white text-sm font-medium hover:bg-white/10 transition disabled:pointer-events-none"
              disabled={exiting}
            >
              Enter the Store
              <span className="inline-block h-2 w-2 rounded-full bg-[#00BFFF] shadow-[0_0_12px_#00BFFF] animate-pulse" />
            </motion.button>
          </div>

          {!uiHidden && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-white/40">
              Drag to orbit · Scroll to zoom
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Default export kept for compatibility with existing `import SplashScreen
// from "./SplashScreen"` usage in app/layout.tsx (which doesn't pass
// onEnter — the component is fully self-contained via localStorage).
export default function SplashScreenSelfContained() {
  return <SplashScreen />;
}
