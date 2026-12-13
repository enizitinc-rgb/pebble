import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { storyStore } from "../../lib/storyStore.js";
import { BOOK_CT, BOOK_H, BOOK_PB, BOOK_T, BOOK_W } from "./HeroBook3D.jsx";

const { damp } = THREE.MathUtils;

function SideBook({
  clothMat,
  coverMat,
  pagesMat,
  ageId,
  targetX,
  restRotY,
  focusIndex,
}) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  const smooth = useRef({
    spread: 0,
    hover: 0,
    focus: 0,
  });

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const s = smooth.current;

    s.spread = damp(s.spread, storyStore.gallerySpread, 4.0, d);
    s.hover = damp(s.hover, hovered ? 1 : 0, 6.0, d);

    const activeFocus =
      storyStore.galleryHoverFocus !== null
        ? storyStore.galleryHoverFocus
        : storyStore.galleryFocus;
    const distToFocus = Math.abs(activeFocus - focusIndex);
    const isFocused = Math.max(0, 1 - distToFocus);
    s.focus = damp(s.focus, isFocused, 4.5, d);

    if (!groupRef.current) return;
    groupRef.current.visible = s.spread > 0.015;
    if (s.spread <= 0.015) return;

    const x = targetX * s.spread;
    const z = -0.35 + (s.focus * 0.42 + s.hover * 0.28) * s.spread;
    const y = -0.35 * (1 - s.spread) + 0.08 + s.hover * 0.12 + s.focus * 0.06;
    const scale = (0.72 + 0.14 * s.spread) * (1 + s.focus * 0.06 + s.hover * 0.04);

    groupRef.current.position.set(x, y, z);
    groupRef.current.rotation.set(
      -s.hover * 0.06,
      restRotY * (1 - s.hover * 0.45),
      0,
    );
    groupRef.current.scale.setScalar(scale);
  });

  const onOver = (e) => {
    e.stopPropagation();
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    setHovered(false);
    document.body.style.cursor = "";
  };
  const onClick = (e) => {
    e.stopPropagation();
    window.dispatchEvent(new CustomEvent("pebble:select-age", { detail: { age: ageId, scroll: true } }));
  };

  return (
    <group
      ref={groupRef}
      visible={false}
      onPointerOver={onOver}
      onPointerOut={onOut}
      onClick={onClick}
    >
      <Float speed={1.4} rotationIntensity={0.05} floatIntensity={0.14}>
        {/* Back board */}
        <RoundedBox
          args={[BOOK_W, BOOK_H, BOOK_CT]}
          radius={0.016}
          smoothness={3}
          position={[0, 0, -BOOK_T / 2 + BOOK_CT / 2]}
          material={clothMat}
        />
        {/* Spine (open-ended curved cloth shell + snugly seated page block) */}
        <mesh position={[-BOOK_W / 2 + 0.014, 0, 0]} material={clothMat}>
          <cylinderGeometry
            args={[BOOK_T / 2, BOOK_T / 2, BOOK_H, 20, 1, true, Math.PI, Math.PI]}
          />
        </mesh>
        {/* Page block */}
        <mesh position={[-0.01, 0, 0]} material={pagesMat}>
          <boxGeometry args={[BOOK_W - 0.058, BOOK_H - 0.09, BOOK_PB]} />
        </mesh>
        {/* Front board + painted cover */}
        <RoundedBox
          args={[BOOK_W, BOOK_H, BOOK_CT]}
          radius={0.016}
          smoothness={3}
          position={[0, 0, BOOK_T / 2 - BOOK_CT / 2]}
          material={clothMat}
        />
        <mesh position={[0, 0, BOOK_T / 2 + 0.002]} material={coverMat}>
          <planeGeometry args={[BOOK_W - 0.032, BOOK_H - 0.032]} />
        </mesh>
      </Float>
    </group>
  );
}

// Act III flanking books for Ages 2-3 (Moo Says Hello) and Ages 6-7+ (The Clockmaker of Jaipur Lane)
// Center book is HeroBook3D (Pebble's First Rain, Ages 4-5).
export default function AgeGallery3D({ assets }) {
  const { sets } = assets;
  return (
    <group>
      <SideBook
        clothMat={sets.clothMoo}
        coverMat={sets.coverMoo}
        pagesMat={sets.pages}
        ageId="2-3"
        targetX={-2.18}
        restRotY={0.34}
        focusIndex={0}
      />
      <SideBook
        clothMat={sets.clothClock}
        coverMat={sets.coverClock}
        pagesMat={sets.pages}
        ageId="6-7"
        targetX={2.18}
        restRotY={-0.34}
        focusIndex={2}
      />
    </group>
  );
}
