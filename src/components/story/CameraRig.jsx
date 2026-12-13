import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { storyPointer, storyStore } from "../../lib/storyStore.js";

const { damp, clamp } = THREE.MathUtils;

// 4-act spline camera positions & look-at targets:
// Act I (0.00): Right-weighted hero framing (copy on left)
// Act II (0.35): Elevated 3/4 macro over open monsoon pop-up spread
// Act III (0.68): Centered wide gallery view of the 3 age-stage books
// Act IV (1.00): Right-weighted Read & Hold duo (tablet + paperback) — clean finale before shelf
const CAMERA_POINTS = [
  new THREE.Vector3(-1.1, 0.52, 6.25),
  new THREE.Vector3(-0.92, 2.25, 4.85),
  new THREE.Vector3(0.0, 0.72, 6.85),
  new THREE.Vector3(-1.22, 0.42, 6.15),
];

const TARGET_POINTS = [
  new THREE.Vector3(-0.95, 0.04, 0.0),
  new THREE.Vector3(-0.75, 0.24, 0.12),
  new THREE.Vector3(0.0, -0.05, 0.0),
  new THREE.Vector3(-0.96, 0.02, 0.0),
];

export default function CameraRig() {
  const { camera } = useThree();

  const { camCurve, tgtCurve } = useMemo(
    () => ({
      camCurve: new THREE.CatmullRomCurve3(CAMERA_POINTS, false, "catmullrom", 0.45),
      tgtCurve: new THREE.CatmullRomCurve3(TARGET_POINTS, false, "catmullrom", 0.45),
    }),
    [],
  );

  const state = useRef({
    camT: 0,
    tgtT: 0,
    px: 0,
    py: 0,
    fov: 34,
    pos: new THREE.Vector3(),
    look: new THREE.Vector3(),
  });

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const s = state.current;

    s.camT = damp(s.camT, clamp(storyStore.cameraT, 0, 1), 4.2, d);
    s.tgtT = damp(s.tgtT, clamp(storyStore.lookAtT, 0, 1), 4.2, d);
    s.px = damp(s.px, storyPointer.x, 3.2, d);
    s.py = damp(s.py, storyPointer.y, 3.2, d);

    camCurve.getPointAt(s.camT, s.pos);
    tgtCurve.getPointAt(s.tgtT, s.look);

    // Subtle cursor parallax
    s.pos.x += s.px * 0.26;
    s.pos.y += -s.py * 0.14;

    camera.position.copy(s.pos);
    camera.lookAt(s.look);

    // Subtle dynamic FOV: tighter in Act II pop-up, wider in Act III 3-book gallery
    const targetFov =
      34 - storyStore.popupUnfold * 3.0 + storyStore.gallerySpread * 4.0;
    s.fov = damp(s.fov, targetFov, 3.5, d);
    if (Math.abs(camera.fov - s.fov) > 0.02) {
      camera.fov = s.fov;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
