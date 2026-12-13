import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyStore } from "../../lib/storyStore.js";

const { damp } = THREE.MathUtils;

const FLOOR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLOOR_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uRipple;
  uniform float uWarmth;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 centered = (vUv - 0.5) * 2.0;
    float dist = length(centered);

    // Radial edge fade so the stage melts seamlessly into #FAF9F6
    float radialFade = 1.0 - smoothstep(0.32, 0.96, dist);
    if (radialFade < 0.002) discard;

    // Subtle concentric watercolor ripples in Act I
    float ring1 = smoothstep(0.025, 0.0, abs(dist - mod(uTime * 0.14, 0.85)));
    float ring2 = smoothstep(0.022, 0.0, abs(dist - mod(uTime * 0.14 + 0.28, 0.85)));
    float ring3 = smoothstep(0.018, 0.0, abs(dist - mod(uTime * 0.14 + 0.56, 0.85)));
    float rippleMask = (ring1 * 0.45 + ring2 * 0.35 + ring3 * 0.25) * (0.28 + uRipple * 0.72);

    // Subtle fine paper fiber noise
    float grain = (hash(floor(vUv * 420.0)) - 0.5) * 0.03;

    vec3 baseCol = mix(vec3(0.955, 0.937, 0.902), vec3(0.965, 0.925, 0.855), uWarmth);
    vec3 rippleCol = mix(vec3(0.145, 0.580, 0.604), vec3(0.184, 0.561, 0.275), smoothstep(0.15, 0.75, dist));

    vec3 finalCol = mix(baseCol, rippleCol, rippleMask * 0.36) + grain;
    float alpha = radialFade * (0.34 + rippleMask * 0.42);

    gl_FragColor = vec4(finalCol, alpha);
  }
`;

// Sculpted river pebbles resting beside the hero book in Act I
const PEBBLES = [
  { pos: [-1.22, -1.36, 0.65], scale: [0.34, 0.16, 0.26], rot: [0.08, 0.4, -0.05], color: "#2F8F46" },
  { pos: [-1.18, -1.21, 0.63], scale: [0.24, 0.12, 0.19], rot: [-0.04, -0.2, 0.06], color: "#25949A" },
  { pos: [-1.16, -1.09, 0.62], scale: [0.15, 0.09, 0.13], rot: [0.05, 0.8, 0.02], color: "#E8B224" },
  { pos: [1.34, -1.38, -0.35], scale: [0.26, 0.11, 0.2], rot: [0.02, -0.6, 0.04], color: "#D94B2B" },
];

export default function StoryFloor() {
  const pebblesRef = useRef();
  const matRef = useRef();

  const floorMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: FLOOR_VERT,
        fragmentShader: FLOOR_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uRipple: { value: 0 },
          uWarmth: { value: 0 },
        },
      }),
    [],
  );

  const pebbleGeo = useMemo(() => new THREE.SphereGeometry(1, 24, 16), []);
  const pebbleMats = useMemo(
    () =>
      PEBBLES.map(
        (p) =>
          new THREE.MeshStandardMaterial({
            color: p.color,
            roughness: 0.58,
            metalness: 0.04,
          }),
      ),
    [],
  );

  useEffect(() => {
    return () => {
      floorMat.dispose();
      pebbleGeo.dispose();
      pebbleMats.forEach((m) => m.dispose());
    };
  }, [floorMat, pebbleGeo, pebbleMats]);

  const smooth = useRef({ ripple: 0, warmth: 0, pebbleVis: 1 });

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const s = smooth.current;

    s.ripple = damp(s.ripple, storyStore.pebbleRipple, 3.8, d);
    s.warmth = damp(s.warmth, storyStore.bedtimeWarmth, 3.2, d);

    floorMat.uniforms.uTime.value = state.clock.elapsedTime;
    floorMat.uniforms.uRipple.value = s.ripple;
    floorMat.uniforms.uWarmth.value = s.warmth;

    // Pebbles stay strictly in Act I and remain hidden during Acts II, III, and IV
    const targetVis = Math.max(
      0,
      1 -
        storyStore.popupUnfold * 1.6 -
        storyStore.gallerySpread * 1.6 -
        storyStore.tabletReveal * 1.6,
    );
    s.pebbleVis = damp(s.pebbleVis, targetVis, 4.0, d);

    if (pebblesRef.current) {
      pebblesRef.current.visible = s.pebbleVis > 0.01;
      pebblesRef.current.position.y = -(1 - s.pebbleVis) * 0.65;
      pebblesRef.current.scale.setScalar(0.82 + s.pebbleVis * 0.18);
    }
  });

  return (
    <group>
      <mesh
        ref={matRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -1.48, 0]}
        material={floorMat}
      >
        <planeGeometry args={[10.5, 10.5]} />
      </mesh>

      <group ref={pebblesRef}>
        {PEBBLES.map((p, idx) => (
          <mesh
            key={p.color}
            position={p.pos}
            scale={p.scale}
            rotation={p.rot}
            geometry={pebbleGeo}
            material={pebbleMats[idx]}
          />
        ))}
      </group>
    </group>
  );
}
