import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  pitchVertexShader,
  pitchFragmentShader,
  beamVertexShader,
  beamFragmentShader,
  particleVertexShader,
  particleFragmentShader,
} from './shaders';

const StadiumEnvironment = ({ isMobile, reducedMotion, pointerRef }) => {
  const pitchMatRef = useRef(null);
  const beamMatLeftRef = useRef(null);
  const beamMatRightRef = useRef(null);
  const particleMatRef = useRef(null);

  const particleCount = isMobile ? 48 : 110;

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random distribution around the pitch & floodlight cone
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 45.164) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      positions[i * 3] = (r1 - 0.5) * 14;
      positions[i * 3 + 1] = -2.2 + r2 * 6.2;
      positions[i * 3 + 2] = -4.5 + r3 * 6.0;
      scales[i] = 0.6 + r1 * 1.4;
      phases[i] = r2 * Math.PI * 2;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));
    return geo;
  }, [particleCount]);

  useEffect(() => {
    return () => {
      particleGeo.dispose();
    };
  }, [particleGeo]);

  const pitchUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uMobile: { value: isMobile ? 1.0 : 0.0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    [isMobile, reducedMotion]
  );

  const beamUniformsLeft = useMemo(
    () => ({
      uTime: { value: 0 },
      uIntensity: { value: 0.24 },
      uColor: { value: new THREE.Color('#c8f169') },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    [reducedMotion]
  );

  const beamUniformsRight = useMemo(
    () => ({
      uTime: { value: 1.8 },
      uIntensity: { value: 0.2 },
      uColor: { value: new THREE.Color('#e8f0dc') },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    [reducedMotion]
  );

  const particleUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
      uColor: { value: new THREE.Color('#d8ebb5') },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
    }),
    [reducedMotion]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pitchMatRef.current) {
      pitchMatRef.current.uniforms.uTime.value = t;
      pitchMatRef.current.uniforms.uPointer.value.lerp(
        new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
        0.08
      );
    }
    if (beamMatLeftRef.current) beamMatLeftRef.current.uniforms.uTime.value = t;
    if (beamMatRightRef.current) beamMatRightRef.current.uniforms.uTime.value = t;
    if (particleMatRef.current) particleMatRef.current.uniforms.uTime.value = t;
  });

  return (
    <group>
      {/* GLSL Stadium Pitch Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.55, -1.5]}>
        <planeGeometry args={[28, 20, 1, 1]} />
        <shaderMaterial
          ref={pitchMatRef}
          vertexShader={pitchVertexShader}
          fragmentShader={pitchFragmentShader}
          uniforms={pitchUniforms}
        />
      </mesh>

      {/* Architectural Stadium Floodlight Towers in Background */}
      {[
        [-5.8, 2.8, -6.5],
        [5.8, 2.8, -6.5],
      ].map(([x, y, z], idx) => (
        <group key={idx} position={[x, y, z]}>
          <mesh position={[0, -2.4, 0]}>
            <cylinderGeometry args={[0.05, 0.08, 5.2, 8]} />
            <meshStandardMaterial color="#181e26" metalness={0.6} roughness={0.5} />
          </mesh>
          <mesh rotation={[0.28, x > 0 ? -0.35 : 0.35, 0]}>
            <boxGeometry args={[1.15, 0.32, 0.14]} />
            <meshStandardMaterial
              color="#1c222b"
              emissive="#c8f169"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>
      ))}

      {/* Volumetric Stadium Floodlight Beams */}
      <mesh position={[-3.2, 1.3, -3.5]} rotation={[0.25, 0, -0.45]}>
        <coneGeometry args={[3.4, 8.2, 24, 1, true]} />
        <shaderMaterial
          ref={beamMatLeftRef}
          vertexShader={beamVertexShader}
          fragmentShader={beamFragmentShader}
          uniforms={beamUniformsLeft}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <mesh position={[3.8, 1.4, -3.2]} rotation={[0.2, 0, 0.4]}>
        <coneGeometry args={[3.6, 8.4, 24, 1, true]} />
        <shaderMaterial
          ref={beamMatRightRef}
          vertexShader={beamVertexShader}
          fragmentShader={beamFragmentShader}
          uniforms={beamUniformsRight}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Atmospheric Stadium Dust Particles */}
      <points geometry={particleGeo}>
        <shaderMaterial
          ref={particleMatRef}
          vertexShader={particleVertexShader}
          fragmentShader={particleFragmentShader}
          uniforms={particleUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export default StadiumEnvironment;
