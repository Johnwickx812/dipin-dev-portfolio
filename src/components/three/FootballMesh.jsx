import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Generates seamless equirectangular diffuse, bump, and roughness textures
 * using exact truncated-icosahedron spherical Voronoi distance (12 pentagons + 20 hexagons).
 */
function createFootballTextures(size = 512) {
  const height = Math.floor(size / 2);

  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = size;
  diffuseCanvas.height = height;
  const dCtx = diffuseCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = height;
  const rCtx = roughCanvas.getContext('2d');

  const dData = dCtx.createImageData(size, height);
  const bData = bCtx.createImageData(size, height);
  const rData = rCtx.createImageData(size, height);

  // 12 icosahedron vertices (pentagon centers)
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];
  const pentCenters = rawVerts.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [x / len, y / len, z / len];
  });

  // 20 icosahedron face centroids (hexagon centers)
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const hexCenters = faces.map(([a, b, c]) => {
    const cx = pentCenters[a][0] + pentCenters[b][0] + pentCenters[c][0];
    const cy = pentCenters[a][1] + pentCenters[b][1] + pentCenters[c][1];
    const cz = pentCenters[a][2] + pentCenters[b][2] + pentCenters[c][2];
    const len = Math.hypot(cx, cy, cz);
    return [cx / len, cy / len, cz / len];
  });

  const panels = [
    ...pentCenters.map((c, idx) => ({ c, isPent: true, offset: 0.0, id: idx })),
    ...hexCenters.map((c, idx) => ({ c, isPent: false, offset: -0.022, id: idx + 12 })),
  ];

  // Fast deterministic grain hash
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };

  const smoothstep = (edge0, edge1, x) => {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
  };

  const lerp = (a, b, t) => a + (b - a) * t;

  for (let py = 0; py < height; py++) {
    const v = (py + 0.5) / height;
    const theta = v * Math.PI;
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);

    for (let px = 0; px < size; px++) {
      const u = (px + 0.5) / size;
      const lambda = u * Math.PI * 2;
      const nx = sinTheta * Math.cos(lambda);
      const ny = cosTheta;
      const nz = sinTheta * Math.sin(lambda);

      let min1 = 999;
      let min2 = 999;
      let winner = panels[0];

      for (let i = 0; i < panels.length; i++) {
        const p = panels[i];
        const dot = Math.max(-1, Math.min(1, nx * p.c[0] + ny * p.c[1] + nz * p.c[2]));
        // Chord distance 2*sin(theta/2) tracks geodesic angle accurately without acos overhead
        const dist = Math.sqrt(Math.max(0, 2 * (1 - dot))) + p.offset;
        if (dist < min1) {
          min2 = min1;
          min1 = dist;
          winner = p;
        } else if (dist < min2) {
          min2 = dist;
        }
      }

      const seamGap = min2 - min1;
      const grain = (hash(px, py) - 0.5) * 8;
      const idx = (py * size + px) * 4;

      // Smooth anti-aliased panel + seam blending
      const seamBlend = smoothstep(0.016, 0.032, seamGap);
      const trimMask =
        winner.isPent
          ? smoothstep(0.022, 0.03, seamGap) * (1 - smoothstep(0.036, 0.048, seamGap))
          : 0;

      const baseR = winner.isPent ? 20 + grain * 0.4 : 226 + grain * 0.6;
      const baseG = winner.isPent ? 24 + grain * 0.4 : 228 + grain * 0.6;
      const baseB = winner.isPent ? 30 + grain * 0.4 : 221 + grain * 0.6;

      // Blend subtle floodlight lime trim on pentagon borders
      const panelR = lerp(baseR, 155, trimMask * 0.85);
      const panelG = lerp(baseG, 198, trimMask * 0.85);
      const panelB = lerp(baseB, 82, trimMask * 0.85);

      dData.data[idx] = Math.max(0, Math.min(255, Math.round(lerp(10, panelR, seamBlend))));
      dData.data[idx + 1] = Math.max(0, Math.min(255, Math.round(lerp(13, panelG, seamBlend))));
      dData.data[idx + 2] = Math.max(0, Math.min(255, Math.round(lerp(17, panelB, seamBlend))));
      dData.data[idx + 3] = 255;

      const edgePuff = smoothstep(0.018, 0.09, seamGap);
      const bumpVal = Math.min(255, Math.max(0, Math.round(lerp(28, 155 + edgePuff * 85 + grain * 0.6, seamBlend))));
      bData.data[idx] = bumpVal;
      bData.data[idx + 1] = bumpVal;
      bData.data[idx + 2] = bumpVal;
      bData.data[idx + 3] = 255;

      const targetRough = winner.isPent ? 130 : 92;
      const roughVal = Math.round(lerp(230, targetRough, seamBlend));
      rData.data[idx] = roughVal;
      rData.data[idx + 1] = roughVal;
      rData.data[idx + 2] = roughVal;
      rData.data[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dData, 0, 0);
  bCtx.putImageData(bData, 0, 0);
  rCtx.putImageData(rData, 0, 0);

  const diffuseMap = new THREE.CanvasTexture(diffuseCanvas);
  diffuseMap.colorSpace = THREE.SRGBColorSpace;
  diffuseMap.wrapS = THREE.RepeatWrapping;
  diffuseMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;

  return { diffuseMap, bumpMap, roughnessMap };
}

const FootballMesh = ({ isMobile, reducedMotion, pointerRef }) => {
  const groupRef = useRef(null);
  const ballRef = useRef(null);
  const ringRef = useRef(null);

  const textures = useMemo(() => createFootballTextures(isMobile ? 512 : 768), [isMobile]);

  useEffect(() => {
    return () => {
      textures.diffuseMap.dispose();
      textures.bumpMap.dispose();
      textures.roughnessMap.dispose();
    };
  }, [textures]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    if (groupRef.current) {
      // Position on right on desktop, lower stage on mobile so text & CTAs stay unobstructed
      const targetX = isMobile ? 0 : 1.85 + px * 0.22;
      const targetY = isMobile ? -1.55 : 0.05 + py * 0.16 + (reducedMotion ? 0 : Math.sin(t * 1.1) * 0.12);
      const targetScale = isMobile ? 0.62 : 1.05;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, dt * 3.5);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, dt * 3.5);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, dt * 4));
    }

    if (ballRef.current && !reducedMotion) {
      ballRef.current.rotation.y += dt * 0.28 + px * dt * 0.35;
      ballRef.current.rotation.x = THREE.MathUtils.lerp(
        ballRef.current.rotation.x,
        0.22 - py * 0.3,
        dt * 3
      );
      ballRef.current.rotation.z = THREE.MathUtils.lerp(
        ballRef.current.rotation.z,
        -0.18 + px * 0.2,
        dt * 3
      );
    }

    if (ringRef.current && !reducedMotion) {
      ringRef.current.rotation.z -= dt * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 1.85, isMobile ? -1.55 : 0.05, 0]}>
      <mesh ref={ballRef} castShadow={false} receiveShadow={false}>
        <sphereGeometry args={[1.32, isMobile ? 42 : 64, isMobile ? 42 : 64]} />
        <meshStandardMaterial
          map={textures.diffuseMap}
          bumpMap={textures.bumpMap}
          bumpScale={0.045}
          roughnessMap={textures.roughnessMap}
          roughness={0.55}
          metalness={0.12}
        />
      </mesh>

      {/* Architectural orbital pitch ring */}
      <mesh ref={ringRef} rotation={[Math.PI * 0.42, 0.25, 0]}>
        <torusGeometry args={[1.82, 0.008, 8, isMobile ? 64 : 110]} />
        <meshBasicMaterial color="#c8f169" transparent opacity={0.28} />
      </mesh>
    </group>
  );
};

export default FootballMesh;
