import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { storyStore } from "../../lib/storyStore.js";

const { damp } = THREE.MathUtils;

const C_PEARL = new THREE.Color("#FAF9F6");
const C_MONSOON_FOG = new THREE.Color("#EFF6F6");
const C_BEDTIME_FOG = new THREE.Color("#F7F0E2");

const C_KEY_SUN = new THREE.Color("#FFF0D6");
const C_KEY_MONSOON = new THREE.Color("#E2F3F5");
const C_KEY_BEDTIME = new THREE.Color("#FFD79A");

const C_FILL_COOL = new THREE.Color("#DCEEF8");
const C_FILL_WARM = new THREE.Color("#F6D6A8");

export default function LightingDirector() {
  const { scene } = useThree();
  const keyRef = useRef();
  const fillRef = useRef();
  const lampRef = useRef();
  const ambRef = useRef();

  const scratch = useMemo(
    () => ({
      fog: new THREE.Color("#FAF9F6"),
      key: new THREE.Color("#FFF0D6"),
      fill: new THREE.Color("#DCEEF8"),
      rain: 0,
      bed: 0,
    }),
    [],
  );

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const targetBed =
      storyStore.bedtimeMode !== null && storyStore.tabletReveal > 0.35
        ? storyStore.bedtimeMode
        : storyStore.bedtimeWarmth;
    scratch.rain = damp(scratch.rain, storyStore.rainIntensity, 3.5, d);
    scratch.bed = damp(scratch.bed, targetBed, 3.8, d);

    // Fog color smoothly shifts: pearl -> subtle monsoon mist -> warm bedtime parchment
    scratch.fog.copy(C_PEARL);
    scratch.fog.lerp(C_MONSOON_FOG, scratch.rain * 0.65);
    scratch.fog.lerp(C_BEDTIME_FOG, scratch.bed * 0.72);
    if (scene.fog) {
      scene.fog.color.copy(scratch.fog);
    }

    // Key directional light
    if (keyRef.current) {
      scratch.key.copy(C_KEY_SUN);
      scratch.key.lerp(C_KEY_MONSOON, scratch.rain * 0.55);
      scratch.key.lerp(C_KEY_BEDTIME, scratch.bed * 0.75);
      keyRef.current.color.copy(scratch.key);
      keyRef.current.intensity = 1.08 - scratch.bed * 0.22;
    }

    // Fill directional light
    if (fillRef.current) {
      scratch.fill.copy(C_FILL_COOL).lerp(C_FILL_WARM, scratch.bed * 0.65);
      fillRef.current.color.copy(scratch.fill);
      fillRef.current.intensity = 0.46 + scratch.rain * 0.16;
    }

    // Cozy bedtime lamp point light in Act IV
    if (lampRef.current) {
      lampRef.current.intensity = scratch.bed * 2.4;
    }

    if (ambRef.current) {
      ambRef.current.intensity = 0.44 - scratch.bed * 0.08;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#FAF9F6", 9.5, 18.5]} />
      <ambientLight ref={ambRef} intensity={0.44} color="#FFFBF4" />
      <directionalLight
        ref={keyRef}
        position={[4.5, 6.0, 5.2]}
        intensity={1.08}
        color="#FFF0D6"
      />
      <directionalLight
        ref={fillRef}
        position={[-4.8, 2.0, 3.6]}
        intensity={0.46}
        color="#DCEEF8"
      />
      {/* Bedtime warm lamp accent (lights up in Act IV) */}
      <pointLight
        ref={lampRef}
        position={[0.4, 2.2, 2.4]}
        intensity={0}
        distance={9}
        decay={2}
        color="#FFC978"
      />
    </>
  );
}
