"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

const works = [
  { title: "Lagos in Motion", image: "https://github.com/user-attachments/assets/c9fd4c64-4a2c-4a51-98f9-df22c9eb4480" },
  { title: "Together", image: "https://github.com/user-attachments/assets/957d72af-4988-4b7a-a011-b6645da15371" },
  { title: "A Wall of Stories", image: "https://github.com/user-attachments/assets/97335e1f-45b9-488a-9aa3-558991c54ffc" },
  { title: "The Musician", image: "https://github.com/user-attachments/assets/c4fbdc6f-738d-4b71-b99b-7eeee90d9b31" },
  { title: "Quiet Intensity", image: "https://github.com/user-attachments/assets/3d84ac50-d2c8-409d-b8ac-847e01408a18" },
  { title: "A Gentle Presence", image: "https://github.com/user-attachments/assets/1b4ac2e8-625e-4b79-8605-180dbea821db" }
];

function FramedArtwork({ texture, position, rotation = 0, scale = 1 }: {
  texture: THREE.Texture;
  position: [number, number, number];
  rotation?: number;
  scale?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      <mesh castShadow position={[0, 0, -0.055]}>
        <boxGeometry args={[1.42, 1.82, 0.12]} />
        <meshStandardMaterial color="#b59a70" roughness={0.55} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0, 0.012]}>
        <boxGeometry args={[1.32, 1.72, 0.035]} />
        <meshStandardMaterial color="#171714" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[1.23, 1.62]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
    </group>
  );
}

function GalleryRoom() {
  const rig = useRef<THREE.Group>(null);
  const cameraTarget = useRef(new THREE.Vector3(0, 0.05, -2.2));
  const textures = useLoader(THREE.TextureLoader, works.map((work) => work.image));

  textures.forEach((texture) => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  });

  const positions: [number, number, number][] = [
    [-4.2, 0.05, -2.7], [-2.55, 0.05, -2.85], [-0.85, 0.05, -3],
    [0.85, 0.05, -3], [2.55, 0.05, -2.85], [4.2, 0.05, -2.7]
  ];

  useFrame((state, delta) => {
    if (!rig.current) return;
    const isMobile = state.size.width < 650;
    const drift = Math.sin(state.clock.elapsedTime * 0.16) * (isMobile ? 0.55 : 1.05);
    const pointerTravel = state.pointer.x * (isMobile ? 0.75 : 1.25);
    const targetX = drift + pointerTravel;
    rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, targetX, 1.25, delta);
    rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, -state.pointer.y * 0.16, 1.8, delta);
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetX * 0.18, 1.4, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.15 + state.pointer.y * 0.12, 1.5, delta);
    cameraTarget.current.set(targetX * 0.16, 0.02, -2.35);
    state.camera.lookAt(cameraTarget.current);
  });

  return (
    <>
      <color attach="background" args={["#e9e6df"]} />
      <fog attach="fog" args={["#e9e6df", 8, 17]} />
      <ambientLight intensity={1.45} />
      <directionalLight position={[-3, 6, 5]} intensity={2.1} />
      <pointLight position={[0, 3.2, -1.8]} intensity={18} distance={12} color="#fff0d9" />
      <group ref={rig}>
        <mesh position={[0, 0, -3.35]} receiveShadow>
          <boxGeometry args={[12, 5.2, 0.28]} />
          <meshStandardMaterial color="#f5f2eb" roughness={0.96} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.42, 0]}>
          <planeGeometry args={[18, 16]} />
          <meshStandardMaterial color="#d8d3c9" roughness={0.9} />
        </mesh>
        {textures.map((texture, index) => (
          <FramedArtwork
            key={works[index].title}
            texture={texture}
            position={positions[index]}
            rotation={-positions[index][0] * 0.055}
            scale={index === 2 || index === 3 ? 1.04 : 0.94}
          />
        ))}
        <mesh position={[0, -1.17, -1.05]} castShadow>
          <boxGeometry args={[2.15, 0.16, 0.72]} />
          <meshStandardMaterial color="#bcb4a6" roughness={0.7} />
        </mesh>
        <mesh position={[0, -1.03, -1.05]}>
          <boxGeometry args={[1.92, 0.08, 0.58]} />
          <meshStandardMaterial color="#e7e1d5" roughness={0.6} />
        </mesh>
      </group>
      <ContactShadows position={[0, -1.4, -1]} opacity={0.18} scale={12} blur={2.8} far={4} />
      <Environment preset="studio" />
    </>
  );
}

function GalleryFallback() {
  return <div className="gallery-scene-fallback" aria-hidden="true">{works.slice(0, 3).map((work) => <img key={work.title} src={work.image} alt="" />)}</div>;
}

export default function GalleryScene() {
  return (
    <div className="gallery-scene">
      <Canvas
        camera={{ position: [0, 0.15, 7.8], fov: 48 }}
        dpr={[1, 1.35]}
        gl={{ antialias: true, alpha: false, powerPreference: "low-power" }}
        shadows={false}
        fallback={<GalleryFallback />}
      >
        <Suspense fallback={null}>
          <GalleryRoom />
        </Suspense>
      </Canvas>
      <div className="gallery-scene-hint" aria-hidden="true">DRAG TO LOOK AROUND <span>↔</span></div>
    </div>
  );
}
