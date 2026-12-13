import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { storyStore } from "../../lib/storyStore.js";

const { damp } = THREE.MathUtils;

// Handcrafted 3D paper-cut pop-up diorama that unfolds directly out of the open hero book in Act II.
// Layered cardstock elements: teal monsoon waves, coral-mango umbrella, rocking origami paper boat, and matte clouds.
export default function MonsoonPopup({ position = [0, 0, 0], gateRef }) {
  const rootRef = useRef();
  const backWaveRef = useRef();
  const frontWaveRef = useRef();
  const umbrellaRef = useRef();
  const boatRef = useRef();
  const cloudsRef = useRef();

  const { geos, mats } = useMemo(() => {
    // 1. Wave paper cutout shape
    const waveShape = new THREE.Shape();
    waveShape.moveTo(-1.15, 0);
    waveShape.lineTo(-1.15, 0.24);
    waveShape.quadraticCurveTo(-0.82, 0.42, -0.48, 0.24);
    waveShape.quadraticCurveTo(-0.14, 0.08, 0.18, 0.26);
    waveShape.quadraticCurveTo(0.55, 0.44, 0.88, 0.24);
    waveShape.quadraticCurveTo(1.04, 0.16, 1.15, 0.22);
    waveShape.lineTo(1.15, 0);
    waveShape.closePath();

    const waveGeo = new THREE.ExtrudeGeometry(waveShape, {
      depth: 0.018,
      bevelEnabled: false,
    });

    // 2. Coral umbrella canopy cutout
    const umbShape = new THREE.Shape();
    umbShape.absarc(0, 0, 0.42, 0, Math.PI, false);
    umbShape.closePath();
    const umbGeo = new THREE.ExtrudeGeometry(umbShape, {
      depth: 0.02,
      bevelEnabled: false,
    });

    // 3. Sunny mango center stripe on umbrella
    const stripeShape = new THREE.Shape();
    stripeShape.moveTo(-0.14, 0);
    stripeShape.quadraticCurveTo(-0.12, 0.24, 0, 0.42);
    stripeShape.quadraticCurveTo(0.12, 0.24, 0.14, 0);
    stripeShape.closePath();
    const stripeGeo = new THREE.ExtrudeGeometry(stripeShape, {
      depth: 0.024,
      bevelEnabled: false,
    });

    // 4. Origami paper boat hull + sail
    const hullShape = new THREE.Shape();
    hullShape.moveTo(-0.28, 0.11);
    hullShape.lineTo(0.28, 0.11);
    hullShape.lineTo(0.19, 0);
    hullShape.lineTo(-0.19, 0);
    hullShape.closePath();
    const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
      depth: 0.08,
      bevelEnabled: false,
    });
    hullGeo.translate(0, 0, -0.04);

    const sailShape = new THREE.Shape();
    sailShape.moveTo(-0.17, 0.11);
    sailShape.lineTo(0, 0.34);
    sailShape.lineTo(0.17, 0.11);
    sailShape.closePath();
    const sailGeo = new THREE.ExtrudeGeometry(sailShape, {
      depth: 0.024,
      bevelEnabled: false,
    });
    sailGeo.translate(0, 0, -0.012);

    // 5. Soft paper cloud
    const cloudShape = new THREE.Shape();
    cloudShape.moveTo(-0.32, 0);
    cloudShape.lineTo(0.32, 0);
    cloudShape.quadraticCurveTo(0.42, 0.02, 0.38, 0.13);
    cloudShape.quadraticCurveTo(0.26, 0.24, 0.12, 0.19);
    cloudShape.quadraticCurveTo(0.0, 0.34, -0.15, 0.2);
    cloudShape.quadraticCurveTo(-0.34, 0.22, -0.38, 0.09);
    cloudShape.quadraticCurveTo(-0.4, 0.0, -0.32, 0);
    const cloudGeo = new THREE.ExtrudeGeometry(cloudShape, {
      depth: 0.016,
      bevelEnabled: false,
    });

    const handleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.56, 10);

    return {
      geos: { waveGeo, umbGeo, stripeGeo, hullGeo, sailGeo, cloudGeo, handleGeo },
      mats: {
        waveBack: new THREE.MeshStandardMaterial({ color: "#1E7880", roughness: 0.85 }),
        waveFront: new THREE.MeshStandardMaterial({ color: "#25949A", roughness: 0.85 }),
        coral: new THREE.MeshStandardMaterial({ color: "#D94B2B", roughness: 0.78 }),
        mango: new THREE.MeshStandardMaterial({ color: "#E8B224", roughness: 0.78 }),
        wood: new THREE.MeshStandardMaterial({ color: "#5C4330", roughness: 0.82 }),
        paper: new THREE.MeshStandardMaterial({ color: "#FAF9F6", roughness: 0.9 }),
        paperCream: new THREE.MeshStandardMaterial({ color: "#F4E8C6", roughness: 0.9 }),
        cloud: new THREE.MeshStandardMaterial({ color: "#EDF5F6", roughness: 0.92 }),
      },
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [geos, mats]);

  const unfold = useRef(0);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    const gate = gateRef ? gateRef.current : 1;
    const targetUnfold = storyStore.popupUnfold * gate;
    unfold.current = damp(unfold.current, targetUnfold, 5.2, d);
    const u = unfold.current;

    if (!rootRef.current) return;
    rootRef.current.visible = u > 0.01;
    if (u <= 0.01) return;

    const t = state.clock.elapsedTime;
    // Decay interactive monsoon breeze gust smoothly
    if (storyStore.gustImpulse > 0.001) {
      storyStore.gustImpulse = damp(storyStore.gustImpulse, 0, 2.4, d);
    }
    const gust = storyStore.gustImpulse;

    // Scale Y cleanly from flat cardstock to upright diorama
    const flatAngle = (1 - u) * (Math.PI / 2);

    if (backWaveRef.current) {
      backWaveRef.current.rotation.x = flatAngle;
      backWaveRef.current.scale.y = Math.max(0.001, u);
    }
    if (frontWaveRef.current) {
      frontWaveRef.current.rotation.x = flatAngle * 0.95;
      frontWaveRef.current.scale.y = Math.max(0.001, u);
    }
    if (umbrellaRef.current) {
      umbrellaRef.current.rotation.x = flatAngle * 1.05;
      umbrellaRef.current.rotation.z = Math.sin(t * (1.4 + gust * 4.5)) * (0.05 + gust * 0.16) * u;
      umbrellaRef.current.scale.setScalar(Math.max(0.001, u));
    }
    if (boatRef.current) {
      boatRef.current.rotation.x = flatAngle;
      boatRef.current.rotation.z = Math.sin(t * (2.2 + gust * 5.0)) * (0.09 + gust * 0.22) * u;
      boatRef.current.position.y = -0.32 + Math.sin(t * (1.8 + gust * 4.0)) * (0.025 + gust * 0.05) * u;
      boatRef.current.scale.setScalar(Math.max(0.001, u));
    }
    if (cloudsRef.current) {
      cloudsRef.current.position.y = 0.68 + Math.sin(t * 1.1) * 0.03 * u;
      cloudsRef.current.position.x = Math.sin(t * 2.5) * gust * 0.14 * u;
      cloudsRef.current.scale.setScalar(Math.max(0.001, u));
    }
  });

  return (
    <group ref={rootRef} position={position} visible={false}>
      {/* Back monsoon wave */}
      <group ref={backWaveRef} position={[0, -0.58, 0.04]}>
        <mesh geometry={geos.waveGeo} material={mats.waveBack} />
      </group>

      {/* Coral & Mango pop-up umbrella */}
      <group ref={umbrellaRef} position={[-0.36, -0.45, 0.16]}>
        <mesh position={[0, 0.28, 0]} geometry={geos.handleGeo} material={mats.wood} />
        <mesh position={[0, 0.5, -0.01]} geometry={geos.umbGeo} material={mats.coral} />
        <mesh position={[0, 0.5, -0.012]} geometry={geos.stripeGeo} material={mats.mango} />
      </group>

      {/* Rocking origami paper boat */}
      <group ref={boatRef} position={[0.42, -0.32, 0.24]}>
        <mesh geometry={geos.hullGeo} material={mats.paper} />
        <mesh geometry={geos.sailGeo} material={mats.paperCream} />
      </group>

      {/* Front monsoon wave */}
      <group ref={frontWaveRef} position={[0.04, -0.68, 0.34]} scale={[0.92, 0.82, 1]}>
        <mesh geometry={geos.waveGeo} material={mats.waveFront} />
      </group>

      {/* Floating paper clouds */}
      <group ref={cloudsRef} position={[0, 0.68, 0.14]}>
        <mesh position={[-0.52, 0.06, 0]} geometry={geos.cloudGeo} material={mats.cloud} />
        <mesh
          position={[0.56, 0.16, 0.06]}
          scale={[0.8, 0.8, 1]}
          geometry={geos.cloudGeo}
          material={mats.cloud}
        />
      </group>
    </group>
  );
}
