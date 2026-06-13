import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function useIsDark() {
  const [isDark, setIsDark] = useState(
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );
  useEffect(() => {
    const el = document.documentElement;
    const update = () => setIsDark(el.classList.contains('dark'));
    update();
    const obs = new MutationObserver(update);
    obs.observe(el, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return isDark;
}

function Smoke({ isDark }: { isDark: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const palette = useMemo(() => {
    if (isDark) {
      return [new THREE.Color('#3b82f6'), new THREE.Color('#a855f7'), new THREE.Color('#ec4899')];
    }
    // light: black, gray, gold
    return [new THREE.Color('#0a0a0a'), new THREE.Color('#9ca3af'), new THREE.Color('#c9a227')];
  }, [isDark]);

  const { positions, colors } = useMemo(() => {
    const count = 1800;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 15;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const t = Math.random();
      const c = t < 0.4 ? palette[0] : t < 0.75 ? palette[1] : palette[2];
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, [palette]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.04;
    ref.current.rotation.x += delta * 0.012;
  });

  useEffect(() => {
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
        size={isDark ? 0.18 : 0.22}
        sizeAttenuation
        vertexColors
        transparent
        opacity={isDark ? 0.55 : 0.35}
        depthWrite={false}
        blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}

function ConnectingLines({ isDark }: { isDark: boolean }) {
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
      <lineBasicMaterial color={isDark ? '#6366f1' : '#c9a227'} transparent opacity={isDark ? 0.18 : 0.22} />
    </lineSegments>
  );
}

export const ParticleField = () => {
  const isDark = useIsDark();
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <Smoke isDark={isDark} />
        <ConnectingLines isDark={isDark} />
      </Canvas>
    </div>
  );
};
