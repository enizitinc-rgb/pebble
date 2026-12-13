import { useCallback, useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { storyPointer, storyStore } from "../../lib/storyStore.js";
import CurvedPage from "./CurvedPage.jsx";
import MonsoonPopup from "./MonsoonPopup.jsx";

export const BOOK_W = 1.66;
export const BOOK_H = 2.22;
export const BOOK_PB = 0.24;
export const BOOK_CT = 0.048;
export const BOOK_T = BOOK_PB + BOOK_CT * 2;
const LEAF_Z = BOOK_PB / 2 + 0.008;

const { damp, lerp, clamp } = THREE.MathUtils;

const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

export default function HeroBook3D({ assets, onReady }) {
  const rootRef = useRef();
  const tiltRef = useRef();
  const shelfRef = useRef();
  const hingeRef = useRef();
  const pageTurn1Ref = useRef(0);
  const pageTurn2Ref = useRef(0);
  const popupGateRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const { sets } = assets;

  const st = useRef({
    manualStep: 0,
    cover: 0,
    leaf1: 0,
    leaf2: 0,
    hover: 0,
    rx: 0.04,
    ry: -0.34,
    rz: 0,
    posX: 0,
    posY: 0.08,
    posZ: 0,
    scale: 1,
    readyFrames: 0,
  });

  const advance = useCallback(() => {
    st.current.manualStep = (st.current.manualStep + 1) % 3;
    window.dispatchEvent(
      new CustomEvent("pebble:book-state", { detail: { open: st.current.manualStep > 0 } }),
    );
  }, []);

  useEffect(() => {
    window.addEventListener("pebble:toggle-book", advance);
    return () => {
      window.removeEventListener("pebble:toggle-book", advance);
      document.body.style.cursor = "";
    };
  }, [advance]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const cur = st.current;
    if (cur.readyFrames < 3 && ++cur.readyFrames === 3) onReady?.();

    const p = storyStore.progress;
    // Allow click-to-peek & hover invitation in Act I; blend cleanly into scroll choreography after Act I
    const manualWeight = p < 0.14 ? 1 - p / 0.14 : 0;
    const manualCover = cur.manualStep >= 1 ? 1 : 0;
    const manualLeaf = cur.manualStep >= 2 ? 1 : 0;

    cur.hover = damp(cur.hover, hovered ? 1 : 0, 5.5, d);

    // Subtle magnetic cover peek (0.045) on hover when closed in Act I
    const hoverPeek = cur.hover * manualWeight * (cur.manualStep === 0 ? 0.045 : 0);

    const rawCover = Math.max(manualCover * manualWeight, storyStore.bookOpen, hoverPeek);
    const rawLeaf = Math.max(manualLeaf * manualWeight, storyStore.pageCurl);

    // Physical constraint 1: Cover opens FIRST and closes LAST.
    // Cover target stays held open if leaves are still closing so cover never slams through a turning page.
    const coverFloor = Math.max(cur.leaf1 + 0.18, cur.leaf2 + 0.14);
    const safeCoverTarget = Math.min(1, Math.max(rawCover, cur.leaf1 > 0.03 ? coverFloor : 0));
    cur.cover = damp(cur.cover, safeCoverTarget, 4.8, d);

    // Physical constraint 2: Pages ONLY begin turning once the hardcover has swung well clear (> 58% open),
    // and can NEVER overtake the hardcover angle.
    const coverCleared = smoothstep(0.56, 0.88, cur.cover);
    const maxLeaf1 = Math.max(0, cur.cover - 0.14);
    const targetLeaf1 = Math.min(maxLeaf1, smoothstep(0.05, 0.88, rawLeaf) * coverCleared);

    const maxLeaf2 = Math.max(0, cur.leaf1 - 0.06);
    const targetLeaf2 = Math.min(maxLeaf2, smoothstep(0.22, 1.0, rawLeaf) * coverCleared);

    cur.leaf1 = damp(cur.leaf1, targetLeaf1, 5.2, d);
    cur.leaf2 = damp(cur.leaf2, targetLeaf2, 4.8, d);
    pageTurn1Ref.current = cur.leaf1;
    pageTurn2Ref.current = cur.leaf2;

    // Physical constraint 3: Pop-up diorama unfolds ONLY after both cover and pages are open,
    // and folds flat before pages close.
    popupGateRef.current =
      smoothstep(0.84, 0.96, cur.cover) * smoothstep(0.7, 0.94, cur.leaf1);

    // Subtle opening arc lift (book rises slightly mid-turn as cover swings open)
    const openArcLift = Math.sin(cur.cover * Math.PI) * 0.065;

    // Position choreography across acts:
    const galleryShiftZ = storyStore.gallerySpread * 0.25;
    const tabletShiftX = storyStore.tabletReveal * 0.96;

    const targetPosX = tabletShiftX;
    const targetPosY =
      0.08 - (1 - storyStore.heroBookLift) * 0.45 + openArcLift + cur.hover * manualWeight * 0.05;
    const targetPosZ = galleryShiftZ + cur.hover * manualWeight * 0.12;

    cur.posX = damp(cur.posX, targetPosX, 4.0, d);
    cur.posY = damp(cur.posY, targetPosY, 4.0, d);
    cur.posZ = damp(cur.posZ, targetPosZ, 4.0, d);

    // Rotation choreography with gentle anticipation roll during cover open
    let targetRy = lerp(-0.34, 0.02, cur.cover);
    targetRy = lerp(targetRy, 0.0, storyStore.gallerySpread);
    targetRy = lerp(targetRy, -0.22, storyStore.tabletReveal);
    targetRy += storyPointer.x * 0.16;

    let targetRx = lerp(0.04, -0.24, storyStore.popupUnfold);
    targetRx = lerp(targetRx, 0.04, storyStore.gallerySpread);
    targetRx = lerp(targetRx, 0.03, storyStore.tabletReveal);
    targetRx -= storyPointer.y * 0.08;

    const targetRz = Math.sin(cur.cover * Math.PI) * -0.025;

    cur.ry = damp(cur.ry, targetRy, 4.0, d);
    cur.rx = damp(cur.rx, targetRx, 4.0, d);
    cur.rz = damp(cur.rz, targetRz, 4.0, d);

    const targetScale =
      1.0 - storyStore.gallerySpread * 0.12 - storyStore.tabletReveal * 0.08;
    cur.scale = damp(cur.scale, targetScale, 3.8, d);

    if (hingeRef.current) {
      hingeRef.current.rotation.y = -cur.cover * Math.PI * 0.89;
    }
    if (shelfRef.current) {
      // Smoothly re-center the open spread around the spine as the cover opens
      const openEase = smoothstep(0, 1, cur.cover);
      shelfRef.current.position.x = -(BOOK_W / 2) * (1 - openEase * 0.94);
    }
    if (tiltRef.current) {
      tiltRef.current.rotation.set(cur.rx, cur.ry, cur.rz);
    }
    if (rootRef.current) {
      rootRef.current.position.set(cur.posX, cur.posY, cur.posZ);
      rootRef.current.scale.setScalar(cur.scale);
    }
  });

  const over = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    setHovered(false);
    document.body.style.cursor = "";
  };
  const click = (e) => {
    e.stopPropagation();
    if (storyStore.gallerySpread > 0.4) {
      window.dispatchEvent(
        new CustomEvent("pebble:select-age", { detail: { age: "4-5", scroll: true } }),
      );
      return;
    }
    advance();
  };

  const spineR = BOOK_T / 2;

  return (
    <group ref={rootRef}>
      <Float
        speed={1.2}
        rotationIntensity={0.05}
        floatIntensity={0.16}
        floatingRange={[-0.025, 0.035]}
      >
        <group ref={tiltRef} onClick={click} onPointerOver={over} onPointerOut={out}>
          <group ref={shelfRef}>
            {/* Rounded back hardcover board */}
            <RoundedBox
              args={[BOOK_W, BOOK_H, BOOK_CT]}
              radius={0.016}
              smoothness={4}
              position={[BOOK_W / 2, 0, -BOOK_T / 2 + BOOK_CT / 2]}
              material={sets.cloth}
            />

            {/* Curved hardcover spine: open-ended cloth shell + concentric embossed gold foil bands + woven headbands */}
            <group position={[0.014, 0, 0]}>
              {/* Outer curved cloth spine shell (openEnded=true avoids bright flat white semicircle cap) */}
              <mesh material={sets.spine}>
                <cylinderGeometry
                  args={[spineR, spineR, BOOK_H, 24, 1, true, Math.PI, Math.PI]}
                />
              </mesh>
              {/* Inner dark cloth spine backing for realistic bookbinding depth */}
              <mesh material={sets.spineInside}>
                <cylinderGeometry
                  args={[spineR - 0.012, spineR - 0.012, BOOK_H - 0.01, 20, 1, true, Math.PI, Math.PI]}
                />
              </mesh>

              {/* Top & bottom woven cream headbands tucked neatly at the page block spine */}
              <mesh position={[0.01, BOOK_H / 2 - 0.052, 0]} material={sets.headband}>
                <cylinderGeometry
                  args={[BOOK_PB / 2 + 0.004, BOOK_PB / 2 + 0.004, 0.022, 18, 1, false, Math.PI, Math.PI]}
                />
              </mesh>
              <mesh position={[0.01, -BOOK_H / 2 + 0.052, 0]} material={sets.headband}>
                <cylinderGeometry
                  args={[BOOK_PB / 2 + 0.004, BOOK_PB / 2 + 0.004, 0.022, 18, 1, false, Math.PI, Math.PI]}
                />
              </mesh>

              {/* Concentric embossed gold foil bands hugging the spine cleanly (x = 0!) */}
              <mesh position={[0, BOOK_H * 0.34, 0]} material={sets.goldBand}>
                <cylinderGeometry
                  args={[spineR + 0.0025, spineR + 0.0025, 0.024, 24, 1, true, Math.PI, Math.PI]}
                />
              </mesh>
              <mesh position={[0, BOOK_H * 0.31, 0]} material={sets.goldBand}>
                <cylinderGeometry
                  args={[spineR + 0.0025, spineR + 0.0025, 0.007, 24, 1, true, Math.PI, Math.PI]}
                />
              </mesh>
              <mesh position={[0, -BOOK_H * 0.34, 0]} material={sets.goldBand}>
                <cylinderGeometry
                  args={[spineR + 0.0025, spineR + 0.0025, 0.024, 24, 1, true, Math.PI, Math.PI]}
                />
              </mesh>
              <mesh position={[0, -BOOK_H * 0.31, 0]} material={sets.goldBand}>
                <cylinderGeometry
                  args={[spineR + 0.0025, spineR + 0.0025, 0.007, 24, 1, true, Math.PI, Math.PI]}
                />
              </mesh>

              {/* Back board hinge groove */}
              <mesh position={[0.056, 0, -BOOK_T / 2 - 0.001]} material={sets.groove}>
                <boxGeometry args={[0.014, BOOK_H - 0.02, 0.006]} />
              </mesh>
            </group>

            {/* Recessed cream page block snugly seated into the spine (zero gap) */}
            <mesh position={[BOOK_W / 2 - 0.022, 0, 0]} material={sets.pages}>
              <boxGeometry args={[BOOK_W - 0.058, BOOK_H - 0.09, BOOK_PB]} />
            </mesh>

            {/* Two staggered organic GLSL vertex-curved turning leaves */}
            <CurvedPage
              width={BOOK_W - 0.11}
              height={BOOK_H - 0.11}
              frontMap={sets.leafFront.map}
              backMap={sets.leafBack.map}
              turnRef={pageTurn1Ref}
              position={[0.045, 0, LEAF_Z + 0.006]}
            />
            <CurvedPage
              width={BOOK_W - 0.11}
              height={BOOK_H - 0.11}
              frontMap={sets.leafFront.map}
              backMap={sets.leafBack.map}
              turnRef={pageTurn2Ref}
              position={[0.045, 0, LEAF_Z]}
            />

            {/* Act II: 3D Paper-Cut Monsoon Pop-Up Diorama anchored to the spine (strictly gated by cover+page open) */}
            <MonsoonPopup position={[0.04, 0, LEAF_Z + 0.02]} gateRef={popupGateRef} />

            {/* Front hardcover board + flush illustrated cover & endpaper */}
            <group ref={hingeRef} position={[0, 0, BOOK_T / 2 - BOOK_CT / 2]}>
              <RoundedBox
                args={[BOOK_W, BOOK_H, BOOK_CT]}
                radius={0.016}
                smoothness={4}
                position={[BOOK_W / 2, 0, 0]}
                material={sets.cloth}
              />
              {/* Front hinge groove moves naturally with the front board */}
              <mesh position={[0.07, 0, BOOK_CT / 2 + 0.001]} material={sets.groove}>
                <boxGeometry args={[0.014, BOOK_H - 0.02, 0.005]} />
              </mesh>
              <mesh position={[BOOK_W / 2, 0, BOOK_CT / 2 + 0.002]} material={sets.cover}>
                <planeGeometry args={[BOOK_W - 0.026, BOOK_H - 0.026]} />
              </mesh>
              <mesh
                position={[BOOK_W / 2, 0, -BOOK_CT / 2 - 0.002]}
                rotation={[0, Math.PI, 0]}
                material={sets.inner}
              >
                <planeGeometry args={[BOOK_W - 0.026, BOOK_H - 0.026]} />
              </mesh>
            </group>
          </group>
        </group>
      </Float>
    </group>
  );
}
