import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import FootballMesh from './FootballMesh';
import StadiumEnvironment from './StadiumEnvironment';
import StadiumFallback from './StadiumFallback';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function isWebGLSupported() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

const CameraRig = ({ pointerRef, reducedMotion }) => {
  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const targetX = pointerRef.current.x * 0.45;
    const targetY = 0.35 + pointerRef.current.y * 0.25;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, dt * 2.4);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, dt * 2.4);
    state.camera.lookAt(0.55, -0.2, 0);
  });

  return null;
};

const StadiumCanvas = ({ isVisible, reducedMotion }) => {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [webglOk] = useState(() => (typeof window !== 'undefined' ? isWebGLSupported() : false));

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const handlePointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  if (!webglOk) {
    return <StadiumFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StadiumFallback />}>
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Canvas
          frameloop={isVisible ? 'always' : 'never'}
          dpr={isMobile ? [1, 1.2] : [1, 1.5]}
          camera={{ position: [0, 0.35, 6.2], fov: isMobile ? 52 : 42, near: 0.1, far: 45 }}
          gl={{
            antialias: !isMobile,
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
          }}
        >
          <color attach="background" args={['#07090c']} />
          <fog attach="fog" args={['#07090c', 7, 20]} />

          {/* Stadium floodlight rig */}
          <ambientLight intensity={0.38} color="#d4ded6" />
          <directionalLight position={[4.5, 6.5, 4.5]} intensity={2.2} color="#f5f8ee" />
          <directionalLight position={[-5.5, 4.0, -3.0]} intensity={1.35} color="#c8f169" />
          <pointLight position={[2.2, -1.6, 2.5]} intensity={1.1} distance={8} color="#9bc74b" />

          <CameraRig pointerRef={pointerRef} reducedMotion={reducedMotion} />
          <StadiumEnvironment
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
          />
          <FootballMesh
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            pointerRef={pointerRef}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};

export default StadiumCanvas;
