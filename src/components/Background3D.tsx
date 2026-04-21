import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function FloatingMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const { size } = useThree();

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(2.2, 1), []);

  if (typeof window !== 'undefined') {
    window.onmousemove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
  }

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.x += (mouse.current.y * 0.5 - meshRef.current.rotation.x) * 0.03;
    meshRef.current.rotation.y += (mouse.current.x * 0.5 - meshRef.current.rotation.y) * 0.03;
    meshRef.current.rotation.z = t * 0.06;
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial color="#ffffff" wireframe opacity={0.08} transparent />
    </mesh>
  );
}

function SmallOrbs() {
  const group = useRef<THREE.Group>(null);
  const count = 5;

  const positions = useMemo(() =>
    Array.from({ length: count }, () => [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 6,
      (Math.random() - 0.5) * 4,
    ] as [number, number, number]),
    []
  );

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const t = clock.getElapsedTime() + i * 1.3;
      child.position.y = positions[i][1] + Math.sin(t * 0.4) * 0.4;
      child.rotation.x = t * 0.3;
      child.rotation.y = t * 0.2;
    });
  });

  return (
    <group ref={group}>
      {positions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <octahedronGeometry args={[0.15 + (i % 3) * 0.08, 0]} />
          <meshBasicMaterial color="#ffffff" wireframe opacity={0.18} transparent />
        </mesh>
      ))}
    </group>
  );
}

export default function Background3D() {
  return (
    <Canvas
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
      camera={{ position: [0, 0, 5], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
    >
      <FloatingMesh />
      <SmallOrbs />
    </Canvas>
  );
}
