// Browser-only 3D scene. Import only through HeroCanvas (lazy) — never at module scope of a route.
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import type { Group, Mesh } from "three";

// three.js needs literal colours; these mirror --glow-purple / --glow-cyan in styles.css.
const PURPLE = "#c026d3";
const VIOLET = "#9333ea";
const CYAN = "#22d3ee";

function Avatar() {
  const group = useRef<Group>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // Ease toward the pointer for a gentle "looking at you" tilt.
    g.rotation.y += (state.pointer.x * 0.6 - g.rotation.y) * 0.05;
    g.rotation.x += (-state.pointer.y * 0.4 - g.rotation.x) * 0.05;
    if (ringA.current) ringA.current.rotation.z += delta * 0.4;
    if (ringB.current) ringB.current.rotation.z -= delta * 0.25;
  });
  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <group position={[0, 0, -2.5]} scale={0.9}>
      <group ref={group}>
        <mesh>
          <icosahedronGeometry args={[1.15, 24]} />
          <MeshDistortMaterial color={VIOLET} emissive={PURPLE} emissiveIntensity={0.25} roughness={0.35} metalness={0.6} distort={0.35} speed={1.8} transparent opacity={0.55} />
        </mesh>
        <mesh scale={0.55}>
          <icosahedronGeometry args={[1, 1]} />
          <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.5} />
        </mesh>
        <mesh ref={ringA} rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.75, 0.018, 12, 120]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.8} />
        </mesh>
        <mesh ref={ringB} rotation={[Math.PI / 1.8, 0.5, 0]}>
          <torusGeometry args={[2.1, 0.012, 12, 120]} />
          <meshBasicMaterial color={PURPLE} transparent opacity={0.7} />
        </mesh>
      </group>
      </group>
    </Float>
  );
}

function Floater({ position, color, kind }: { position: [number, number, number]; color: string; kind: "oct" | "torus" | "box" }) {
  return (
    <Float speed={1.2} rotationIntensity={1.2} floatIntensity={1.5} position={position}>
      <mesh>
        {kind === "oct" && <octahedronGeometry args={[0.32]} />}
        {kind === "torus" && <torusKnotGeometry args={[0.22, 0.07, 64, 8]} />}
        {kind === "box" && <boxGeometry args={[0.35, 0.35, 0.35]} />}
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} wireframe={kind === "box"} />
      </mesh>
    </Float>
  );
}

function Rig({ children }: { children: React.ReactNode }) {
  const g = useRef<Group>(null);
  useFrame((state) => {
    if (!g.current) return;
    g.current.position.x += (state.pointer.x * 0.3 - g.current.position.x) * 0.03;
    g.current.position.y += (state.pointer.y * 0.2 - g.current.position.y) * 0.03;
  });
  return <group ref={g}>{children}</group>;
}

export default function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={active ? "always" : "never"}
      aria-hidden="true"
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[-4, 3, 4]} intensity={22} color={PURPLE} />
      <pointLight position={[4, -2, 3]} intensity={18} color={CYAN} />
      <Rig>
        <Avatar />
        <Floater position={[-3.4, 1.6, -1]} color={PURPLE} kind="oct" />
        <Floater position={[3.5, 1.4, -1.5]} color={CYAN} kind="torus" />
        <Floater position={[-3.0, -1.7, -0.5]} color={CYAN} kind="box" />
        <Floater position={[3.2, -1.6, -0.8]} color={PURPLE} kind="oct" />
        <Sparkles count={160} scale={[12, 7, 6]} size={2.2} speed={0.35} color={PURPLE} />
        <Sparkles count={80} scale={[12, 7, 6]} size={1.6} speed={0.25} color={CYAN} />
      </Rig>
    </Canvas>
  );
}
