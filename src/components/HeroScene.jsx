import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import { heroStore, pointer } from "../lib/heroStore.js";
import { buildBookAssets } from "../lib/bookAssets.js";

const W = 1.68;
const H = 2.24;
const PB = 0.24;
const CT = 0.048;
const T = PB + CT * 2;
const BASE_Y = -0.28;
const { damp, clamp } = THREE.MathUtils;

const smoothRange = (p, start, end) => {
  const t = clamp((p - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
};

const LEAF_SPECS = [
  { pos: [-1.85, 1.05, -1.2], rot: [0.3, 0.2, 0.5], scale: 0.16, speed: 0.65, color: "#237036" },
  { pos: [1.75, 1.15, -1.35], rot: [-0.2, 0.4, -0.4], scale: 0.14, speed: 0.75, color: "#4D8B55" },
  { pos: [-1.95, -0.45, -1.45], rot: [0.4, -0.2, 0.9], scale: 0.13, speed: 0.55, color: "#6E9E68" },
  { pos: [1.9, -0.55, -1.15], rot: [-0.3, 0.3, -0.8], scale: 0.15, speed: 0.7, color: "#237036" },
  { pos: [-0.95, 1.55, -1.6], rot: [0.2, 0.5, 0.2], scale: 0.12, speed: 0.6, color: "#4D8B55" },
  { pos: [0.95, -1.3, -1.3], rot: [-0.2, -0.3, 0.7], scale: 0.13, speed: 0.68, color: "#6E9E68" },
];

function GentleLeaves() {
  const group = useRef();
  const leafGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.5);
    shape.bezierCurveTo(0.42, -0.2, 0.42, 0.3, 0, 0.65);
    shape.bezierCurveTo(-0.42, 0.3, -0.42, -0.2, 0, -0.5);
    return new THREE.ShapeGeometry(shape, 10);
  }, []);

  useEffect(() => () => leafGeo.dispose(), [leafGeo]);

  useFrame(({ clock }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.children.forEach((mesh, i) => {
      const spec = LEAF_SPECS[i];
      mesh.position.y = spec.pos[1] + Math.sin(t * spec.speed + i * 1.4) * 0.12;
      mesh.position.x = spec.pos[0] + Math.cos(t * spec.speed * 0.6 + i) * 0.06;
      mesh.rotation.z = spec.rot[2] + Math.sin(t * 0.45 + i) * 0.12;
    });
  });

  return (
    <group ref={group}>
      {LEAF_SPECS.map((leaf, i) => (
        <mesh
          key={i}
          geometry={leafGeo}
          position={leaf.pos}
          rotation={leaf.rot}
          scale={leaf.scale}
        >
          <meshStandardMaterial
            color={leaf.color}
            roughness={0.68}
            transparent
            opacity={0.52}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function Book({ reduced }) {
  const root = useRef();
  const tilt = useRef();
  const shelf = useRef();
  const hinge = useRef();
  const leaf1 = useRef();
  const leaf2 = useRef();
  const leaf3 = useRef();
  const s = useRef({ cover: 0, l1: 0, l2: 0, l3: 0, rx: 0, ry: 0 });
  const { viewport } = useThree();
  const assets = useMemo(buildBookAssets, []);
  const { sets } = assets;

  useEffect(() => {
    document.fonts
      ?.load(`600 40px Fraunces`)
      .then(() => document.fonts.ready)
      .then(assets.repaint)
      .catch(() => {});
    return () => {
      document.body.style.cursor = "";
      assets.dispose();
    };
  }, [assets]);

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05);
    const st = s.current;
    const p = heroStore.p;

    const tCover = smoothRange(p, 0.06, 0.24);
    const tL1 = smoothRange(p, 0.30, 0.50);
    const tL2 = smoothRange(p, 0.56, 0.76);
    const tL3 = smoothRange(p, 0.80, 0.96);

    st.cover = damp(st.cover, tCover, 5.5, d);
    st.l1 = damp(st.l1, tL1, 5.5, d);
    st.l2 = damp(st.l2, tL2, 5.5, d);
    st.l3 = damp(st.l3, tL3, 5.5, d);
    st.ry = damp(st.ry, reduced ? 0 : pointer.x * 0.18, 3.2, d);
    st.rx = damp(st.rx, reduced ? 0 : -pointer.y * 0.1, 3.2, d);

    // Front cover swings open to -158°
    hinge.current.rotation.y = -st.cover * Math.PI * 0.88;

    // 3 leaves turn smoothly with proper z-stack inversion so they never z-fight
    const turnLeaf = (ref, t, zRight, zLeft) => {
      ref.current.rotation.y = -t * Math.PI * 0.85;
      const arc = Math.sin(t * Math.PI) * 0.045;
      ref.current.position.z = THREE.MathUtils.lerp(zRight, zLeft, t) + arc;
    };

    turnLeaf(leaf1, st.l1, PB / 2 + 0.015, PB / 2 + 0.005);
    turnLeaf(leaf2, st.l2, PB / 2 + 0.009, PB / 2 + 0.012);
    turnLeaf(leaf3, st.l3, PB / 2 + 0.003, PB / 2 + 0.019);

    // Center the spine when closed, center the 2-page spread when open
    shelf.current.position.x = -(W / 2) * (1 - st.cover * 0.96);

    // Face the reader head-on as the book opens so every spread is crisp and legible
    tilt.current.rotation.set(
      st.rx + st.cover * 0.04,
      BASE_Y * (1 - st.cover * 0.92) + st.ry,
      0,
    );

    // Scale gently so the full open 2-page spread fits comfortably inside the viewport
    const closedFit = Math.min(1.06, viewport.width / 2.6);
    const openFit = Math.min(0.94, viewport.width / 3.9);
    const fit = THREE.MathUtils.lerp(closedFit, openFit, st.cover);
    root.current.scale.setScalar(fit);
    root.current.position.set(0, 0.08, 0);
  });

  const over = (e) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    document.body.style.cursor = "";
  };
  const click = (e) => {
    e.stopPropagation();
    window.dispatchEvent(new Event("pebble:advance-story"));
  };

  return (
    <group ref={root}>
      <Float
        speed={reduced ? 0 : 1.1}
        rotationIntensity={reduced ? 0 : 0.06}
        floatIntensity={reduced ? 0 : 0.16}
        floatingRange={[-0.02, 0.03]}
      >
        <group ref={tilt} onClick={click} onPointerOver={over} onPointerOut={out}>
          <group ref={shelf}>
            {/* Rounded back hardcover board */}
            <RoundedBox
              args={[W, H, CT]}
              radius={0.016}
              smoothness={4}
              position={[W / 2, 0, -T / 2 + CT / 2]}
              material={sets.cloth}
            />

            {/* Curved hardcover spine with gold bands and groove ribs */}
            <group position={[0.02, 0, 0]}>
              <mesh material={sets.spine}>
                <cylinderGeometry args={[T / 2, T / 2, H, 20, 1, false, Math.PI, Math.PI]} />
              </mesh>
              <mesh position={[-T / 2 + 0.002, H * 0.34, 0]} material={sets.goldBand}>
                <cylinderGeometry args={[T / 2 + 0.003, T / 2 + 0.003, 0.024, 16, 1, true, Math.PI, Math.PI]} />
              </mesh>
              <mesh position={[-T / 2 + 0.002, -H * 0.34, 0]} material={sets.goldBand}>
                <cylinderGeometry args={[T / 2 + 0.003, T / 2 + 0.003, 0.024, 16, 1, true, Math.PI, Math.PI]} />
              </mesh>
              <mesh position={[0.065, 0, T / 2 + 0.001]} material={sets.groove}>
                <boxGeometry args={[0.014, H - 0.02, 0.008]} />
              </mesh>
              <mesh position={[0.065, 0, -T / 2 - 0.001]} material={sets.groove}>
                <boxGeometry args={[0.014, H - 0.02, 0.008]} />
              </mesh>
              <mesh position={[0.02, H / 2 - 0.06, 0]} material={sets.headband}>
                <cylinderGeometry args={[PB / 2 + 0.006, PB / 2 + 0.006, 0.032, 16, 1, false, Math.PI, Math.PI]} />
              </mesh>
              <mesh position={[0.02, -H / 2 + 0.06, 0]} material={sets.headband}>
                <cylinderGeometry args={[PB / 2 + 0.006, PB / 2 + 0.006, 0.032, 16, 1, false, Math.PI, Math.PI]} />
              </mesh>
            </group>

            {/* Recessed cream page block (Spread 4 Right) */}
            <mesh position={[W / 2 - 0.01, 0, 0]} material={sets.pages}>
              <boxGeometry args={[W - 0.11, H - 0.1, PB]} />
            </mesh>

            {/* Leaf 3 (Spread 3 Right / Spread 4 Left) */}
            <group ref={leaf3} position={[0.06, 0, PB / 2 + 0.003]}>
              <mesh position={[(W - 0.12) / 2, 0, 0]} material={sets.leaf3}>
                <boxGeometry args={[W - 0.12, H - 0.1, 0.005]} />
              </mesh>
            </group>

            {/* Leaf 2 (Spread 2 Right / Spread 3 Left) */}
            <group ref={leaf2} position={[0.06, 0, PB / 2 + 0.009]}>
              <mesh position={[(W - 0.12) / 2, 0, 0]} material={sets.leaf2}>
                <boxGeometry args={[W - 0.12, H - 0.1, 0.005]} />
              </mesh>
            </group>

            {/* Leaf 1 (Spread 1 Right / Spread 2 Left) */}
            <group ref={leaf1} position={[0.06, 0, PB / 2 + 0.015]}>
              <mesh position={[(W - 0.12) / 2, 0, 0]} material={sets.leaf1}>
                <boxGeometry args={[W - 0.12, H - 0.1, 0.005]} />
              </mesh>
            </group>

            {/* Front hardcover board (Cover / Endpaper) */}
            <group ref={hinge} position={[0, 0, T / 2 - CT / 2]}>
              <RoundedBox
                args={[W, H, CT]}
                radius={0.016}
                smoothness={4}
                position={[W / 2, 0, 0]}
                material={sets.cloth}
              />
              <mesh position={[W / 2, 0, CT / 2 + 0.002]} material={sets.cover}>
                <planeGeometry args={[W - 0.032, H - 0.032]} />
              </mesh>
              <mesh
                position={[W / 2, 0, -CT / 2 - 0.002]}
                rotation={[0, Math.PI, 0]}
                material={sets.inner}
              >
                <planeGeometry args={[W - 0.032, H - 0.032]} />
              </mesh>
            </group>
          </group>
        </group>
      </Float>

      {!reduced && <GentleLeaves />}

      <ContactShadows
        position={[0, -1.95, 0]}
        opacity={0.28}
        scale={7.5}
        blur={2.4}
        far={4.2}
        frames={1}
        resolution={256}
        color="#5C4D3C"
      />
    </group>
  );
}

function Ready({ onReady }) {
  const n = useRef(0);
  useFrame(() => {
    if (n.current < 3 && ++n.current === 3) onReady?.();
  });
  return null;
}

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

const LF = (p) => <Lightformer onUpdate={(o) => o.lookAt(0, 0, 0)} {...p} />;

export default function HeroScene({ active, onReady, onLost, onRestored }) {
  useEffect(() => {
    const move = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.04, 6.3], fov: 34 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
    >
      <Environment resolution={256}>
        <LF form="rect" intensity={2.5} color="#FFE8C2" position={[4.5, 4, 4]} scale={[6, 5, 1]} />
        <LF form="rect" intensity={1.3} color="#D8EEFA" position={[-5, 1.5, 3.5]} scale={[5, 5, 1]} />
        <LF form="rect" intensity={1.2} color="#FFF7EA" position={[0, 6, 1]} scale={[8, 6, 1]} />
        <LF form="rect" intensity={0.65} color="#EFE6D5" position={[0, -5, 3]} scale={[8, 2, 1]} />
      </Environment>
      <ambientLight intensity={0.34} />
      <directionalLight position={[4, 5, 5]} intensity={1.0} color="#FFF0D6" />
      <directionalLight position={[-4, 1, 3]} intensity={0.4} color="#D7EEF7" />
      <Book reduced={false} />
      <Ready onReady={onReady} />
      <ContextGuard onLost={onLost} onRestored={onRestored} />
    </Canvas>
  );
}
