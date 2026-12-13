import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Subdivided book leaf with a custom GLSL vertex shader injected via MeshStandardMaterial.onBeforeCompile.
// Keeps full PBR matte paper shading while curving organically along the spine as `turnRef.current` moves 0 -> 1.
export default function CurvedPage({
  width,
  height,
  frontMap,
  backMap,
  turnRef,
  position = [0, 0, 0],
}) {
  const uniforms = useMemo(
    () => ({
      uTurn: { value: 0 },
    }),
    [],
  );

  // Geometry anchored at x = 0 (spine) extending to x = +width
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(width, height, 28, 6);
    g.translate(width / 2, 0, 0);
    return g;
  }, [width, height]);

  const patchMaterial = (mat, isBack = false) => {
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTurn = uniforms.uTurn;
      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          /* glsl */ `
          #include <common>
          uniform float uTurn;
          `,
        )
        .replace(
          "#include <begin_vertex>",
          /* glsl */ `
          #include <begin_vertex>
          float rawU = clamp(position.x / ${width.toFixed(4)}, 0.0, 1.0);
          float uNorm = ${isBack ? "1.0 - rawU" : "rawU"};
          float archPeak = sin(clamp(uTurn, 0.0, 1.0) * 3.14159265);
          // Gentle parabolic spine arch + subtle outer-corner peel (kept sleek so pages never intersect the cover)
          float curveZ = sin(uNorm * 3.14159265) * 0.14 * archPeak;
          float cornerPeel = uNorm * uNorm * (uv.y - 0.5) * 0.055 * archPeak;
          transformed.z += ${isBack ? "-curveZ - cornerPeel" : "curveZ + cornerPeel"};
          `,
        );
    };
    mat.customProgramCacheKey = () => (isBack ? "curved-page-back" : "curved-page-front");
    return mat;
  };

  const { frontMat, backMat } = useMemo(() => {
    const f = patchMaterial(
      new THREE.MeshStandardMaterial({
        map: frontMap,
        roughness: 0.88,
        metalness: 0.0,
        side: THREE.FrontSide,
      }),
      false,
    );
    const b = patchMaterial(
      new THREE.MeshStandardMaterial({
        map: backMap,
        roughness: 0.88,
        metalness: 0.0,
        side: THREE.FrontSide,
      }),
      true,
    );
    return { frontMat: f, backMat: b };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frontMap, backMap]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      frontMat.dispose();
      backMat.dispose();
    };
  }, [geometry, frontMat, backMat]);

  const groupRef = useRef();

  useFrame(() => {
    const t = turnRef.current;
    uniforms.uTurn.value = t;
    if (groupRef.current) {
      groupRef.current.rotation.y = -t * Math.PI * 0.86;
      groupRef.current.position.z = position[2] + t * 0.045;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Front of leaf */}
      <mesh geometry={geometry} material={frontMat} position={[0, 0, 0.002]} />
      {/* Back of leaf (flipped 180° around Y so illustration faces viewer once turned) */}
      <mesh
        geometry={geometry}
        material={backMat}
        position={[width, 0, -0.002]}
        rotation={[0, Math.PI, 0]}
      />
    </group>
  );
}
