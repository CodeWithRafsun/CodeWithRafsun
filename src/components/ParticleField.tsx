import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Stars() {
  const ref = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, colors } = useMemo(() => {
    const count = 2200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const blue = new THREE.Color('#3b82f6');
    const pink = new THREE.Color('#ec4899');
    const purple = new THREE.Color('#a855f7');
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const t = Math.random();
      const c = t < 0.4 ? blue : t < 0.75 ? purple : pink;
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.05;
    ref.current.rotation.x += delta * 0.015;
    const tx = mouse.current.x * 0.3;
    const ty = mouse.current.y * 0.3;
    ref.current.rotation.y += (tx - ref.current.rotation.y * 0.0001) * 0.0001;
    ref.current.rotation.x += (ty - ref.current.rotation.x * 0.0001) * 0.0001;
  });

  // Track mouse via window
  useMemo(() => {
    if (typeof window === 'undefined') return;
    const handler = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={colors.length / 3} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ConnectingLines() {
  const ref = useRef<THREE.LineSegments>(null);
  const { positions } = useMemo(() => {
    const count = 60;
    const pts: number[] = [];
    for (let i = 0; i < count; i++) {
      const r1 = 4 + Math.random() * 3;
      const a1 = Math.random() * Math.PI * 2;
      const b1 = Math.random() * Math.PI * 2;
      const r2 = 4 + Math.random() * 3;
      const a2 = a1 + (Math.random() - 0.5) * 0.6;
      const b2 = b1 + (Math.random() - 0.5) * 0.6;
      pts.push(
        r1 * Math.cos(a1) * Math.sin(b1),
        r1 * Math.sin(a1) * Math.sin(b1),
        r1 * Math.cos(b1),
        r2 * Math.cos(a2) * Math.sin(b2),
        r2 * Math.sin(a2) * Math.sin(b2),
        r2 * Math.cos(b2)
      );
    }
    return { positions: new Float32Array(pts) };
  }, []);

  useFrame((_, d) => {
    if (!ref.current) return;
    ref.current.rotation.y += d * 0.03;
    ref.current.rotation.x -= d * 0.01;
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color="#6366f1" transparent opacity={0.18} />
    </lineSegments>
  );
}

export const ParticleField = () => {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <Stars />
        <ConnectingLines />
      </Canvas>
    </div>
  );
};
