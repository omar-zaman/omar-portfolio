# Replacing the photo with a 3D scan

1. Export the scan as one `.glb` file with its textures inside.
   - For `bust`: head and shoulders.
   - For `body`: a full body with a skeleton, an idle animation and a greeting animation.
2. Make the file smaller. Use Meshopt, not Draco, because the site does not load Draco files:

   ```
   npx @gltf-transform/cli optimize scan.glb omar.glb --compress meshopt --texture-compress webp
   ```

   Aim for less than 3 MB.
3. Save it here as `public/models/omar.glb`.
4. In `src/content/portrait.ts`, set `mode` to `"bust"` or `"body"`.
5. For `body`, set `idleClip` and `greetClip` to the names of the animations in the file. If a name is wrong, `npm run dev` lists the right ones in the browser console.
6. Run `npm run dev`, scroll to the About section and adjust the model if needed. It is centred and fitted first, then these are applied:
   - `rotationY`: degrees. Try `180` if the model faces away.
   - `scale`: `1` fills the frame. Use less if a waving arm is cut off.
   - `position`: right, up, towards the viewer. The frame is 2 units high.

The photo always shows first. It stays if the file is missing or broken, or if the visitor has reduced motion, data saver or no WebGL.

To go back to the photo, set `mode` to `"photo"`. Three.js is then not loaded for the portrait.
