import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { storyPointer, storyStore } from "../../lib/storyStore.js";

const { damp } = THREE.MathUtils;

// Act IV glowing 3D eBook tablet that glides in beside the tactile paperback for the Read & Hold Bundle beat.
export default function Tablet3D({ assets }) {
  const groupRef = useRef();
  const { sets } = assets;
  const smooth = useRef({ reveal: 0 });

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    smooth.current.reveal = damp(smooth.current.reveal, storyStore.tabletReveal, 3.8, d);
    const r = smooth.current.reveal;

    if (!groupRef.current) return;
    groupRef.current.visible = r > 0.015;
    if (r <= 0.015) return;

    // Glides in smoothly to sit cleanly beside HeroBook3D (at x = +0.96) with breathing room from left copy
    groupRef.current.position.set(
      -2.0 + r * 1.45,
      -0.32 * (1 - r) + 0.02,
      -0.55 * (1 - r) + 0.14,
    );
    groupRef.current.rotation.set(
      0.03 - storyPointer.y * 0.07,
      0.24 + storyPointer.x * 0.14,
      -0.02,
    );
    groupRef.current.scale.setScalar(0.84 + r * 0.14);

    // Subtle bedtime screen radiance boost
    sets.tabletScreen.emissiveIntensity = 0.24 + storyStore.bedtimeWarmth * 0.28;
  });

  return (
    <group ref={groupRef} visible={false}>
      <Float speed={1.35} rotationIntensity={0.05} floatIntensity={0.14}>
        {/* Sleek rounded matte charcoal bezel */}
        <RoundedBox
          args={[1.56, 2.06, 0.085]}
          radius={0.07}
          smoothness={4}
          material={sets.bezel}
        />
        {/* Illustrated glowing eBook screen */}
        <mesh position={[0, 0, 0.044]} material={sets.tabletScreen}>
          <planeGeometry args={[1.4, 1.88]} />
        </mesh>
      </Float>
    </group>
  );
}
