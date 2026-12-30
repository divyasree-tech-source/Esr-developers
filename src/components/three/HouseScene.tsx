"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls, RoundedBox } from "@react-three/drei";
import { useRef } from "react";
import type { Group } from "three";

const WALL = "#f4f1ea";
const DARK = "#2b2f33";
const WOOD = "#8a5a3b";
const GLASS = "#ffd58a";
const GREEN = "#1b7a47";

function Glass({ position, size }: { position: [number, number, number]; size: [number, number, number] }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={GLASS} emissive={GLASS} emissiveIntensity={0.9} roughness={0.15} metalness={0.1} />
    </mesh>
  );
}

function Tree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.6, 8]} />
        <meshStandardMaterial color={WOOD} />
      </mesh>
      <mesh position={[0, 0.85, 0]} castShadow>
        <icosahedronGeometry args={[0.38, 0]} />
        <meshStandardMaterial color="#2f8f57" flatShading />
      </mesh>
    </group>
  );
}

function House() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const { x, y } = state.pointer;
    ref.current.rotation.y += (x * 0.35 - 0.5 - ref.current.rotation.y) * 0.04 + 0.0015;
    ref.current.rotation.x += (-y * 0.08 - ref.current.rotation.x) * 0.04;
  });

  return (
    <group ref={ref} position={[0, -0.9, 0]}>
      {/* lawn plinth */}
      <RoundedBox args={[5.4, 0.18, 4]} radius={0.06} position={[0, -0.09, 0]} receiveShadow>
        <meshStandardMaterial color="#7cc28f" />
      </RoundedBox>
      {/* pool */}
      <mesh position={[1.4, 0.01, 1.3]}>
        <boxGeometry args={[1.8, 0.02, 0.9]} />
        <meshStandardMaterial color="#4cc3e6" emissive="#1a8fb5" emissiveIntensity={0.35} roughness={0.05} />
      </mesh>
      {/* ground floor volume */}
      <mesh position={[-0.3, 0.55, -0.3]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.1, 2]} />
        <meshStandardMaterial color={WALL} />
      </mesh>
      <Glass position={[-0.6, 0.5, 0.71]} size={[2, 0.85, 0.02]} />
      {/* garage door */}
      <mesh position={[0.95, 0.42, 0.71]}>
        <boxGeometry args={[0.8, 0.75, 0.02]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      {/* first floor cantilever */}
      <mesh position={[0.2, 1.55, -0.1]} castShadow>
        <boxGeometry args={[3, 0.9, 2.1]} />
        <meshStandardMaterial color={WALL} />
      </mesh>
      <mesh position={[-0.9, 1.55, 0.96]}>
        <boxGeometry args={[0.8, 0.9, 0.04]} />
        <meshStandardMaterial color={WOOD} />
      </mesh>
      <Glass position={[0.55, 1.55, 0.96]} size={[2, 0.65, 0.02]} />
      {/* roof slabs */}
      <mesh position={[0.2, 2.06, -0.1]} castShadow>
        <boxGeometry args={[3.4, 0.12, 2.5]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      <mesh position={[-0.3, 1.07, 0.15]} castShadow>
        <boxGeometry args={[3.7, 0.08, 1.4]} />
        <meshStandardMaterial color={DARK} />
      </mesh>
      {/* balcony rail */}
      <mesh position={[0.55, 1.18, 0.98]}>
        <boxGeometry args={[2, 0.22, 0.02]} />
        <meshStandardMaterial color="#cde8f5" transparent opacity={0.45} />
      </mesh>
      {/* chimney accent */}
      <mesh position={[1.35, 2.3, -0.7]} castShadow>
        <boxGeometry args={[0.3, 0.4, 0.3]} />
        <meshStandardMaterial color={GREEN} />
      </mesh>
      <Tree position={[-2.2, 0, 1.2]} />
      <Tree position={[-2.3, 0, -1.2]} scale={1.25} />
      <Tree position={[2.3, 0, -1.3]} scale={0.9} />
    </group>
  );
}

export default function HouseScene({ interactive = true }: { interactive?: boolean }) {
  return (
    <Canvas shadows dpr={[1, 1.8]} camera={{ position: [8.5, 5.2, 10], fov: 30 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.65} />
      <hemisphereLight args={["#fff8ec", "#9fc9ae", 0.6]} />
      <directionalLight position={[5, 8, 4]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <pointLight position={[-3, 2, 3]} intensity={6} color="#ffcf8a" />
      <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.5}>
        <House />
      </Float>
      <ContactShadows position={[0, -1.1, 0]} opacity={0.35} scale={10} blur={2.6} far={3} />
      {interactive && <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={0.9} maxPolarAngle={1.35} />}
    </Canvas>
  );
}
