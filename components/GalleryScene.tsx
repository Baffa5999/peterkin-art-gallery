"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function ArtworkFrame({ position, rotation, color, imageTone }: { position: [number, number, number]; rotation: [number, number, number]; color: string; imageTone: string }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.055]} castShadow>
        <boxGeometry args={[1.48, 1.92, 0.09]} />
        <meshStandardMaterial color="#e9e5dc" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0, 0.005]}>
        <boxGeometry args={[1.31, 1.75, 0.018]} />
        <meshStandardMaterial color={imageTone} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0, 0.025]}>
        <planeGeometry args={[1.19, 1.62]} />
        <meshStandardMaterial color={color} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[0.68, 0.88]} />
        <meshStandardMaterial color={imageTone} roughness={0.9} />
      </mesh>
    </group>
  );
}

function GalleryObjects() {
  const group = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, (state.pointer.x * 0.13), 4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, (-state.pointer.y * 0.06), 4, delta);
  });

  return (
    <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, 0]} receiveShadow>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#e9e5dc" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.2, -2.4]} receiveShadow>
        <boxGeometry args={[8, 4.8, 0.24]} />
        <meshStandardMaterial color="#f5f3ee" roughness={0.95} />
      </mesh>
      <ArtworkFrame position={[-1.55, 0.15, -2.22]} rotation={[0, 0.035, -0.035]} color="#b76e4d" imageTone="#e6c8a8" />
      <ArtworkFrame position={[0.15, 0.15, -2.21]} rotation={[0, -0.02, 0.018]} color="#4d5e52" imageTone="#d7c8a8" />
      <ArtworkFrame position={[1.85, 0.15, -2.22]} rotation={[0, -0.035, 0.035]} color="#6f6a83" imageTone="#d9b7a0" />
      <mesh position={[-2.5, 0.1, -0.7]} rotation={[0, 0.42, 0]}>
        <boxGeometry args={[0.08, 4.6, 3.5]} />
        <meshStandardMaterial color="#f8f6f0" roughness={0.95} />
      </mesh>
      <mesh position={[2.5, 0.1, -0.7]} rotation={[0, -0.42, 0]}>
        <boxGeometry args={[0.08, 4.6, 3.5]} />
        <meshStandardMaterial color="#f8f6f0" roughness={0.95} />
      </mesh>
      <Float speed={0.8} rotationIntensity={0.08} floatIntensity={0.13}>
        <mesh position={[0, -0.78, 0.15]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[1.1, 0.08, 0.42]} />
          <meshStandardMaterial color="#c8c1b5" roughness={0.8} />
        </mesh>
      </Float>
    </group>
  );
}

export default function GalleryScene() {
  return (
    <Canvas camera={{ position: [0, 0.15, 5.6], fov: 42 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={["#eeece6"]} />
      <ambientLight intensity={1.4} />
      <directionalLight position={[-3, 5, 4]} intensity={2.2} castShadow />
      <spotLight position={[0, 4, -1]} angle={0.7} penumbra={0.8} intensity={18} color="#fff2dc" />
      <GalleryObjects />
      <ContactShadows position={[0, -1.32, 0]} opacity={0.22} scale={9} blur={2.5} far={3} />
      <Environment preset="studio" />
    </Canvas>
  );
}