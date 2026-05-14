import React, { useRef, useMemo, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { useScroll } from "motion/react";

const FloatingObject = ({ position, rotationSpeed, color }: { position: [number, number, number], rotationSpeed: number, color: string }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scrollYProgress } = useScroll();
  
  useFrame((state) => {
    if (meshRef.current) {
      const scroll = scrollYProgress.get();
      meshRef.current.rotation.x += 0.01 * rotationSpeed + scroll * 0.05;
      meshRef.current.rotation.y += 0.01 * rotationSpeed + scroll * 0.1;
      
      // Move object based on scroll
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2 - scroll * 10;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[1, 0.3, 32, 100]} />
        <MeshDistortMaterial
          color={color}
          speed={3}
          distort={0.4}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>
    </Float>
  );
};

const Threads = () => {
  const points = useMemo(() => {
    const p = [];
    for (let i = 0; i < 100; i++) {
      p.push(new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15
      ));
    }
    return p;
  }, []);

  const lineRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      lineRef.current.rotation.z = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={lineRef}>
      {points.map((p, i) => (
        <Sphere key={i} args={[0.02, 16, 16]} position={p as any}>
          <meshBasicMaterial color="#ffffff" transparent opacity={0.2} />
        </Sphere>
      ))}
    </group>
  );
};

const CentralLoom = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { scrollYProgress } = useScroll();

  useFrame((state) => {
    if (meshRef.current) {
      const scroll = scrollYProgress.get();
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2 + scroll * 2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3 + scroll * 3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusKnotGeometry args={[1.5, 0.05, 128, 16]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.1} emissive="#D4AF37" emissiveIntensity={0.2} />
      </mesh>
    </Float>
  );
};

export const ThreeScene = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <pointLight position={[-10, -10, -10]} />
        
        <FloatingObject position={[-2, 1, 0]} rotationSpeed={0.5} color="#D4AF37" />
        <FloatingObject position={[2, -1.5, -1]} rotationSpeed={0.8} color="#ffffff" />
        
        <CentralLoom />
        
        <Threads />
        
        {/* Background Particles */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[100, 100]} />
          <meshBasicMaterial color="#0A0A0A" transparent opacity={0} />
        </mesh>
      </Canvas>
    </div>
  );
};
