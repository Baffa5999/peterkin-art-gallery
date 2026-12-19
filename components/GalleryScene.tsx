"use client";

import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// The source images are deliberately rendered as ordinary <img>s, not WebGL
// textures. GitHub's attachment host need not grant CORS access to a canvas.
// Their DOM planes are projected with the very same camera as the room.
const ART = [
  {
    src: "https://github.com/user-attachments/assets/c4fbdc6f-738d-4b71-b99b-7eeee90d9b31",
    x: 0.85, y: 2.65, width: 1.65, height: 2.95,
    crop: [0.122, 0.033, 0.886, 0.974],
  },
  {
    src: "https://github.com/user-attachments/assets/9a0cfbe0-4559-4e17-bc63-1ef38e016a67",
    x: 3.4, y: 2.65, width: 2.65, height: 1.47,
    crop: [0.125, 0.08, 0.895, 0.927],
  },
  {
    src: "https://github.com/user-attachments/assets/c21b9496-0b73-44ae-b2ba-9e825a0108e7",
    x: 6.05, y: 2.65, width: 1.65, height: 2.35,
    crop: [0, 0, 1, 1],
  },
] as const;
const WALL_Z = -4;
const IMAGE_Z = -3.79;
type ArtRefs = React.MutableRefObject<Array<HTMLDivElement | null>>;

class SceneBoundary extends Component<
  { children: React.ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Frame({ art }: { art: (typeof ART)[number] }) {
  const { x, y, width: w, height: h } = art;
  return (
    <group position={[x, y, WALL_Z + 0.06]}>
      {/* Layered dark wood, antique brass lip and an inset canvas. */}
      <mesh position={[0, 0, 0.04]}>
        <boxGeometry args={[w + 0.24, h + 0.24, 0.12]} />
        <meshStandardMaterial color="#21130e" roughness={0.58} />
      </mesh>
      <mesh position={[0, 0, 0.11]}>
        <boxGeometry args={[w + 0.12, h + 0.12, 0.035]} />
        <meshStandardMaterial color="#9d763f" metalness={0.65} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0, 0.14]}>
        <boxGeometry args={[w + 0.045, h + 0.045, 0.03]} />
        <meshStandardMaterial color="#271a13" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0, 0.155]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial color="#34251b" />
      </mesh>
      <mesh position={[0, -h / 2 - 0.34, 0.015]}>
        <boxGeometry args={[0.32, 0.12, 0.025]} />
        <meshStandardMaterial color="#b79a6d" metalness={0.45} roughness={0.5} />
      </mesh>
    </group>
  );
}

function Spot({ x }: { x: number }) {
  const target = useMemo(() => {
    const object = new THREE.Object3D();
    object.position.set(x, 2.55, WALL_Z + 0.1);
    return object;
  }, [x]);
  return (
    <group>
      <primitive object={target} />
      <spotLight position={[x, 5.12, -2.65]} target={target} color="#ffd39b" intensity={55} angle={0.5} penumbra={0.85} distance={8} decay={2} />
      <mesh position={[x, 5.3, -2.65]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.12, 0.22, 12]} />
        <meshStandardMaterial color="#2b1f18" metalness={0.65} roughness={0.42} />
      </mesh>
      <mesh position={[x, 5.175, -2.65]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.067, 12]} />
        <meshBasicMaterial color="#ffe1aa" />
      </mesh>
    </group>
  );
}

function Room() {
  return (
    <>
      <color attach="background" args={["#20140f"]} />
      <ambientLight intensity={0.5} color="#d5b594" />
      <hemisphereLight args={["#e5c9a3", "#281810", 0.8]} />
      <pointLight position={[-4, 4.2, 1]} color="#d59b5e" intensity={15} distance={15} />
      {/* Rear wall, return walls, ceiling and a softly reflective timber floor. */}
      <mesh position={[0, 2.75, WALL_Z - 0.1]}>
        <boxGeometry args={[20, 5.5, 0.2]} />
        <meshStandardMaterial color="#5a3e2b" roughness={0.95} />
      </mesh>
      <mesh position={[-9.95, 2.75, 2]}>
        <boxGeometry args={[0.1, 5.5, 12]} />
        <meshStandardMaterial color="#33231b" roughness={0.95} />
      </mesh>
      <mesh position={[9.95, 2.75, 2]}>
        <boxGeometry args={[0.1, 5.5, 12]} />
        <meshStandardMaterial color="#38271e" roughness={0.95} />
      </mesh>
      <mesh position={[0, -0.05, 2]}>
        <boxGeometry args={[20, 0.1, 12]} />
        <meshStandardMaterial color="#2c1b14" roughness={0.5} metalness={0.12} />
      </mesh>
      <mesh position={[0, 5.52, 2]}>
        <boxGeometry args={[20, 0.08, 12]} />
        <meshStandardMaterial color="#281b16" roughness={0.9} />
      </mesh>
      {/* Subtle timber panel seams, picture rail and base moulding. */}
      {[-8, -5.8, -3.6, -1.4, 8.5].map((x) => (
        <mesh key={x} position={[x, 2.7, -3.97]}>
          <boxGeometry args={[0.045, 5.3, 0.05]} />
          <meshStandardMaterial color="#352218" roughness={0.8} />
        </mesh>
      ))}
      {[0.2, 0.34, 5.12, 5.25].map((y, index) => (
        <mesh key={y} position={[0, y, -3.92]}>
          <boxGeometry args={[20, index % 2 ? 0.045 : 0.1, 0.16]} />
          <meshStandardMaterial color={index % 2 ? "#977043" : "#302019"} metalness={index % 2 ? 0.4 : 0.05} roughness={0.65} />
        </mesh>
      ))}
      {Array.from({ length: 19 }, (_, i) => (
        <mesh key={i} position={[(i - 9) * 1.05, 0.006, 1.5]}>
          <boxGeometry args={[0.012, 0.005, 11]} />
          <meshBasicMaterial color="#1d120e" />
        </mesh>
      ))}
      {/* Overhead track and pools of warm light. */}
      <mesh position={[3.2, 5.38, -2.65]}>
        <boxGeometry args={[8.4, 0.06, 0.09]} />
        <meshStandardMaterial color="#211711" metalness={0.65} roughness={0.45} />
      </mesh>
      {ART.map((art) => <Spot key={art.src} x={art.x} />)}
      {ART.map((art) => <Frame key={art.src} art={art} />)}
    </>
  );
}

function CameraAndPlanes({ refs, reducedMotion }: { refs: ArtRefs; reducedMotion: boolean }) {
  const { camera, size, invalidate } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const startedAt = useRef<number | null>(null);
  const matrix = useMemo(() => new THREE.Matrix4(), []);

  useEffect(() => {
    invalidate();
    if (reducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reducedMotion, invalidate]);

  useFrame((state, delta) => {
    if (!size.width || !size.height) return;
    const mobile = size.width < 700;
    const cam = camera as THREE.PerspectiveCamera;
    const fov = mobile ? 42 : 39;
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    if (startedAt.current === null) startedAt.current = state.clock.elapsedTime;
    const t = Math.max(0, state.clock.elapsedTime - startedAt.current);
    const glide = reducedMotion ? 1 : THREE.MathUtils.smoothstep(t, 0, 7);
    const drift = reducedMotion ? 0 : Math.sin(Math.max(0, t - 7) * 0.12) * 0.13;
    const ease = 1 - Math.exp(-Math.min(delta, 0.1) * 2);
    current.current.x += ((reducedMotion ? 0 : pointer.current.x) - current.current.x) * ease;
    current.current.y += ((reducedMotion ? 0 : pointer.current.y) - current.current.y) * ease;
    const aimX = mobile ? 2.65 : 1.55;
    cam.position.set(aimX - 0.65 + glide * 0.65 + drift + current.current.x * 0.12, 2.5 + current.current.y * 0.055, mobile ? 10.1 : 7.2);
    cam.lookAt(aimX, 2.65, WALL_Z);
    cam.updateMatrixWorld();
    matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);

    // Project each wall rectangle as a CSS homography. No canvas pixel reads,
    // texture uploads, proxy, or cross-origin canvas access are needed.
    ART.forEach((art, index) => {
      const element = refs.current[index];
      if (!element) return;
      const point = (x: number, y: number) => new THREE.Vector4(x, y, IMAGE_Z, 1).applyMatrix4(matrix);
      const a = point(art.x - art.width / 2, art.y + art.height / 2);
      const b = point(art.x + art.width / 2, art.y + art.height / 2);
      const c = point(art.x - art.width / 2, art.y - art.height / 2);
      const sx = (v: THREE.Vector4) => (v.x + v.w) * size.width / 2;
      const sy = (v: THREE.Vector4) => (v.w - v.y) * size.height / 2;
      const ax = sx(a), ay = sy(a);
      const bx = (sx(b) - ax) / 100, by = (sy(b) - ay) / 100, bw = (b.w - a.w) / 100;
      const cx = (sx(c) - ax) / 100, cy = (sy(c) - ay) / 100, cw = (c.w - a.w) / 100;
      element.style.transform = `matrix3d(${bx},${by},0,${bw},${cx},${cy},0,${cw},0,0,1,0,${ax},${ay},0,${a.w})`;
      element.style.visibility = a.w > 0 ? "visible" : "hidden";
    });
  });
  return null;
}

function ArtImage({ art }: { art: (typeof ART)[number] }) {
  const [left, top, right, bottom] = art.crop;
  const w = right - left, h = bottom - top;
  return (
    // Decorative duplicate of the gallery's artwork content; no CORS flag is set.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={art.src} alt="" draggable={false} onError={(event) => { event.currentTarget.style.display = "none"; }} style={{ position: "absolute", width: `${100 / w}%`, height: `${100 / h}%`, maxWidth: "none", left: `${-left / w * 100}%`, top: `${-top / h * 100}%` }} />
  );
}

export default function GalleryScene() {
  const [webgl, setWebgl] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const refs = useRef<Array<HTMLDivElement | null>>([]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    try {
      const canvas = document.createElement("canvas");
      setWebgl(Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl")));
    } catch { setWebgl(false); }
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <div className="gallery-3d-scene" aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background: "radial-gradient(ellipse at 73% 38%, #6c4932 0%, #342218 48%, #170e0a 100%)" }}>
      {webgl ? (
        <>
          <SceneBoundary onFailure={() => setWebgl(false)}>
            <Canvas dpr={[1, 1.5]} frameloop={reducedMotion ? "demand" : "always"} camera={{ position: [1, 2.5, 7.2], fov: 39, near: 0.1, far: 60 }} gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }} onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", () => setWebgl(false), { once: true });
            }}>
              <Room />
              <CameraAndPlanes refs={refs} reducedMotion={reducedMotion} />
            </Canvas>
          </SceneBoundary>
          <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
            {ART.map((art, i) => (
              <div key={art.src} ref={(node) => { refs.current[i] = node; }} style={{ position: "absolute", left: 0, top: 0, width: 100, height: 100, overflow: "hidden", transformOrigin: "0 0", visibility: "hidden", boxShadow: "0 1px 5px rgba(0,0,0,.18)" }}><ArtImage art={art} /></div>
            ))}
          </div>
        </>
      ) : (
        <div style={{ position: "absolute", right: "8%", top: "20%", height: "57%", aspectRatio: "0.56", overflow: "hidden", border: "7px solid #2a1a12", boxShadow: "0 0 0 2px #9d763f, 0 16px 50px #110904" }}><ArtImage art={ART[0]} /></div>
      )}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(19,11,8,.56) 0%, rgba(19,11,8,.18) 40%, transparent 68%), linear-gradient(0deg, rgba(16,9,6,.32), transparent 38%)", pointerEvents: "none" }} />
    </div>
  );
}
