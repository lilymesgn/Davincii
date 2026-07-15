# Loading the real PS5 / DualSense 3D models

The Sketchfab pages linked in the brief —

- PS5 console: https://sketchfab.com/3d-models/playstation-5-54810f0b23a441ca93f44a8b06ec937b
- DualSense controller: https://sketchfab.com/3d-models/ps5-dualsense-controller-49138c28de334c84955719ffcb4e7aab

cannot be fetched by a build script: Sketchfab requires a logged-in account,
acceptance of the model's individual license, and a manual "Download 3D
Model" click (they don't expose a public API for anonymous `.glb` downloads).
So this codebase ships with **hand-built procedural placeholder geometry**
(`components/scenes/PS5Model.tsx` and `DualSenseModel.tsx`) that already has
the right silhouette, materials, animation rig, and lighting response — it
renders instantly with zero external assets, and looks correct in the splash
screen and section accents right now.

To swap in the real, licensed models:

1. Open each Sketchfab link, sign in, and check the license (both linked
   models are typically CC Attribution — keep the required credit).
2. Click **Download 3D Model → glTF/GLB**.
3. Compress/optimize before shipping — raw Sketchfab exports are often
   50–200MB. Run them through `gltf-transform`:
   ```bash
   npx @gltf-transform/cli optimize ps5-raw.glb public/models/ps5.glb --compress draco
   npx @gltf-transform/cli optimize dualsense-raw.glb public/models/dualsense.glb --compress draco
   ```
   Target: under 5MB each for fast first paint.
4. Drop the optimized files at:
   - `public/models/ps5.glb`
   - `public/models/dualsense.glb`
5. In `components/scenes/PS5Model.tsx` and `DualSenseModel.tsx`, replace the
   procedural `<group>` contents with a `useGLTF` loader:
   ```tsx
   import { useGLTF } from "@react-three/drei";

   export default function PS5Model(props: GroupProps) {
     const { scene } = useGLTF("/models/ps5.glb");
     return <primitive object={scene} {...props} />;
   }
   useGLTF.preload("/models/ps5.glb");
   ```
6. Keep the existing `<Float>` wrapper, lighting rig, and `useFrame` tilt
   logic in `SplashScene.tsx` and `FloatingConsole.tsx` — they're written to
   work with *any* child mesh/group, procedural or imported, so nothing else
   needs to change.
7. If the imported model's scale/pivot is off (common with Sketchfab
   exports), wrap it: `<primitive object={scene} scale={0.01} position={[0, -1, 0]} />`
   and adjust by eye in the browser.

Because Draco-compressed glTF needs a decoder, also add once in
`app/layout.tsx` (or wherever your root Canvas mounts) if you see decode
errors:
```tsx
import { useGLTF } from "@react-three/drei";
useGLTF.preload("/models/ps5.glb", true); // true = use Draco CDN decoder
```
