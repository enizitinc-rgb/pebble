import { Suspense, useEffect, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";
import { storyPointer } from "../../lib/storyStore.js";
import { buildBookAssets } from "../../lib/bookAssets.js";
import CameraRig from "./CameraRig.jsx";
import LightingDirector from "./LightingDirector.jsx";
import StoryFloor from "./StoryFloor.jsx";
import HeroBook3D from "./HeroBook3D.jsx";
import AgeGallery3D from "./AgeGallery3D.jsx";
import Tablet3D from "./Tablet3D.jsx";
import StoryParticles from "./StoryParticles.jsx";

function ContextGuard({ onLost, onRestored }) {
  const gl = useThree((t) => t.gl);
  useEffect(() => {
    const el = gl.domElement;
    const lost = (e) => {
      e.preventDefault();
      onLost();
    };
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", onRestored);
    return () => {
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [gl, onLost, onRestored]);
  return null;
}

function StoryWorld({ tier, onReady }) {
  const assets = useMemo(buildBookAssets, []);

  useEffect(() => {
    document.fonts
      ?.load(`600 40px Fraunces`)
      .then(() => document.fonts.ready)
      .then(assets.repaint)
      .catch(() => {});
    return () => {
      assets.dispose();
    };
  }, [assets]);

  return (
    <>
      <CameraRig />
      <LightingDirector />
      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.58} />
      </Suspense>

      <StoryFloor />
      <HeroBook3D assets={assets} onReady={onReady} />
      <AgeGallery3D assets={assets} />
      <Tablet3D assets={assets} />
      <StoryParticles tier={tier} />

      <ContactShadows
        position={[0, -1.46, 0]}
        opacity={0.28}
        scale={8.5}
        blur={2.4}
        far={3.6}
        resolution={tier === "high" ? 256 : 128}
        color="#5C4D3C"
      />
    </>
  );
}

export default function StoryCanvas({ active, tier = "high", onReady, onLost, onRestored }) {
  useEffect(() => {
    const move = (e) => {
      storyPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      storyPointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      dpr={tier === "high" ? [1, 1.75] : [1, 1.25]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [-0.95, 0.55, 6.15], fov: 34 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.04,
      }}
    >
      <StoryWorld tier={tier} onReady={onReady} />
      <ContextGuard onLost={onLost} onRestored={onRestored} />
    </Canvas>
  );
}
