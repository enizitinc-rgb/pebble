import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyStore } from "../../lib/storyStore.js";

const { damp } = THREE.MathUtils;

// Circle-shaped mote shader with vUv for silky bokeh dots
const MOTE_VERT_UV = /* glsl */ `
  attribute vec3 aOffset;
  attribute float aPhase;
  attribute float aScale;
  uniform float uTime;
  uniform float uWarmth;
  varying vec2 vUv;
  varying float vAlpha;

  void main() {
    vUv = uv;
    float t = uTime * 0.55 + aPhase;
    vec3 drift = vec3(
      sin(t * 0.9 + aPhase) * 0.35,
      cos(t * 0.7 + aPhase * 1.3) * 0.28,
      sin(t * 0.6 - aPhase) * 0.22
    );
    vec4 mvPos = modelViewMatrix * vec4(aOffset + drift, 1.0);
    float pulse = 0.65 + 0.35 * sin(uTime * 2.1 + aPhase * 3.0);
    float size = aScale * (1.0 + uWarmth * 0.45) * pulse;
    mvPos.xy += position.xy * size;
    vAlpha = (0.34 + uWarmth * 0.52) * pulse;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const MOTE_FRAG_UV = /* glsl */ `
  uniform float uWarmth;
  varying vec2 vUv;
  varying float vAlpha;
  void main() {
    float dist = length(vUv - 0.5) * 2.0;
    float circle = 1.0 - smoothstep(0.15, 1.0, dist);
    if (circle < 0.01) discard;
    vec3 col = mix(vec3(0.91, 0.70, 0.14), vec3(1.0, 0.86, 0.42), uWarmth);
    gl_FragColor = vec4(col, circle * vAlpha);
  }
`;

const RAIN_VERT = /* glsl */ `
  attribute vec3 aOffset;
  attribute float aSpeed;
  attribute float aPhase;
  uniform float uTime;
  uniform float uRain;
  varying float vFade;

  void main() {
    float fall = mod(uTime * aSpeed + aPhase, 1.0);
    vec3 p = aOffset;
    p.y = mix(2.3, -0.4, fall);
    p.x -= fall * 0.42; // Gentle monsoon breeze slant

    // Slant the thin raindrop quad along fall vector
    vec3 local = position;
    local.x -= local.y * 0.18;

    vec4 mvPos = modelViewMatrix * vec4(p + local, 1.0);
    vFade = sin(fall * 3.14159265) * uRain;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const RAIN_FRAG = /* glsl */ `
  varying float vFade;
  void main() {
    if (vFade < 0.01) discard;
    gl_FragColor = vec4(0.145, 0.580, 0.604, vFade * 0.48);
  }
`;

// Deterministic PRNG so particle distribution is identical across renders
function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function StoryParticles({ tier = "high" }) {
  const moteCount = tier === "high" ? 72 : 36;
  const rainCount = tier === "high" ? 56 : 28;

  const { moteGeo, moteMat, rainGeo, rainMat } = useMemo(() => {
    const rand = mulberry32(4207);

    // 1. Instanced botanical motes / bedtime fireflies
    const baseMote = new THREE.PlaneGeometry(1, 1);
    const mGeo = new THREE.InstancedBufferGeometry();
    mGeo.index = baseMote.index;
    mGeo.attributes.position = baseMote.attributes.position;
    mGeo.attributes.uv = baseMote.attributes.uv;

    const offsets = new Float32Array(moteCount * 3);
    const phases = new Float32Array(moteCount);
    const scales = new Float32Array(moteCount);

    for (let i = 0; i < moteCount; i++) {
      offsets[i * 3 + 0] = (rand() - 0.5) * 6.8;
      offsets[i * 3 + 1] = (rand() - 0.45) * 3.6;
      offsets[i * 3 + 2] = (rand() - 0.5) * 3.2;
      phases[i] = rand() * Math.PI * 2;
      scales[i] = 0.045 + rand() * 0.075;
    }

    mGeo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(offsets, 3));
    mGeo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(phases, 1));
    mGeo.setAttribute("aScale", new THREE.InstancedBufferAttribute(scales, 1));
    mGeo.instanceCount = moteCount;
    baseMote.dispose();

    const mMat = new THREE.ShaderMaterial({
      vertexShader: MOTE_VERT_UV,
      fragmentShader: MOTE_FRAG_UV,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uWarmth: { value: 0 },
      },
    });

    // 2. Instanced localized monsoon raindrops above the Act II open book
    const baseRain = new THREE.PlaneGeometry(0.012, 0.22);
    const rGeo = new THREE.InstancedBufferGeometry();
    rGeo.index = baseRain.index;
    rGeo.attributes.position = baseRain.attributes.position;

    const rOffsets = new Float32Array(rainCount * 3);
    const rSpeeds = new Float32Array(rainCount);
    const rPhases = new Float32Array(rainCount);

    for (let i = 0; i < rainCount; i++) {
      rOffsets[i * 3 + 0] = (rand() - 0.5) * 2.8;
      rOffsets[i * 3 + 1] = 0;
      rOffsets[i * 3 + 2] = (rand() - 0.4) * 1.4;
      rSpeeds[i] = 0.75 + rand() * 0.65;
      rPhases[i] = rand();
    }

    rGeo.setAttribute("aOffset", new THREE.InstancedBufferAttribute(rOffsets, 3));
    rGeo.setAttribute("aSpeed", new THREE.InstancedBufferAttribute(rSpeeds, 1));
    rGeo.setAttribute("aPhase", new THREE.InstancedBufferAttribute(rPhases, 1));
    rGeo.instanceCount = rainCount;
    baseRain.dispose();

    const rMat = new THREE.ShaderMaterial({
      vertexShader: RAIN_VERT,
      fragmentShader: RAIN_FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uRain: { value: 0 },
      },
    });

    return { moteGeo: mGeo, moteMat: mMat, rainGeo: rGeo, rainMat: rMat };
  }, [moteCount, rainCount]);

  useEffect(() => {
    return () => {
      moteGeo.dispose();
      moteMat.dispose();
      rainGeo.dispose();
      rainMat.dispose();
    };
  }, [moteGeo, moteMat, rainGeo, rainMat]);

  const rainMeshRef = useRef();
  const smooth = useRef({ rain: 0, warmth: 0 });

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const t = state.clock.elapsedTime;
    const targetRain = Math.min(1.4, storyStore.rainIntensity + storyStore.gustImpulse * 0.45);
    const targetBed =
      storyStore.bedtimeMode !== null && storyStore.tabletReveal > 0.35
        ? storyStore.bedtimeMode
        : storyStore.bedtimeWarmth;
    smooth.current.rain = damp(smooth.current.rain, targetRain, 4.0, d);
    smooth.current.warmth = damp(smooth.current.warmth, targetBed, 3.5, d);

    moteMat.uniforms.uTime.value = t;
    moteMat.uniforms.uWarmth.value = smooth.current.warmth;

    rainMat.uniforms.uTime.value = t;
    rainMat.uniforms.uRain.value = smooth.current.rain;
    if (rainMeshRef.current) {
      rainMeshRef.current.visible = smooth.current.rain > 0.015;
    }
  });

  return (
    <group>
      <mesh geometry={moteGeo} material={moteMat} frustumCulled={false} />
      <mesh
        ref={rainMeshRef}
        geometry={rainGeo}
        material={rainMat}
        visible={false}
        frustumCulled={false}
      />
    </group>
  );
}
