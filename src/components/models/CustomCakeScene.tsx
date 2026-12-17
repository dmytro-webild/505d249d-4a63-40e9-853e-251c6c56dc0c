"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Colors
const GOLD = "#C5A059";
const GOLD_LIGHT = "#E5C158";
const BLUSH_PINK = "#F2D5D8";
const CREAM = "#FAF6F0";
const CHOC_DARK = "#3D2B1F";
const COOKIE_DOUGH = "#DCAB6B";

// Pseudo-random generator function (pure)
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Single Chocolate Chip Stud
function ChocolateChip({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} scale={[0.07, 0.05, 0.07]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial color={CHOC_DARK} roughness={0.4} />
    </mesh>
  );
}

// Chocolate Chip Cookie Component
function ChocChipCookie({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });

  const chipPositions: [number, number, number][] = useMemo(
    () => [
      [0.15, 0.06, 0.15],
      [-0.18, 0.06, 0.1],
      [0.0, 0.06, -0.22],
      [-0.12, 0.06, -0.12],
      [0.22, 0.06, -0.1],
      [-0.05, 0.06, 0.22],
    ],
    []
  );

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      {/* Base Cookie Disc */}
      <mesh>
        <cylinderGeometry args={[0.42, 0.45, 0.12, 24]} />
        <meshStandardMaterial color={COOKIE_DOUGH} roughness={0.75} />
      </mesh>
      {/* Chips */}
      {chipPositions.map((pos, i) => (
        <ChocolateChip key={i} position={pos} />
      ))}
    </group>
  );
}

// Scalloped Iced Sugar Cookie
function SugarCookie({
  position,
  rotation,
  icingColor = BLUSH_PINK,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  icingColor?: string;
}) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y -= delta * 0.35;
      meshRef.current.rotation.z += delta * 0.15;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      {/* Cookie Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.42, 0.1, 32]} />
        <meshStandardMaterial color="#E8C393" roughness={0.7} />
      </mesh>
      {/* Royal Icing Top */}
      <mesh position={[0, 0.055, 0]}>
        <cylinderGeometry args={[0.36, 0.36, 0.03, 32]} />
        <meshStandardMaterial color={icingColor} roughness={0.3} />
      </mesh>
      {/* Gold Rim / Accent */}
      <mesh position={[0, 0.06, 0]}>
        <torusGeometry args={[0.36, 0.02, 12, 32]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.25} />
      </mesh>
    </group>
  );
}

// French Macaron Component
function Macaron({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
      meshRef.current.rotation.x -= delta * 0.25;
    }
  });

  return (
    <group ref={meshRef} position={position} rotation={rotation}>
      {/* Top Shell */}
      <mesh position={[0, 0.08, 0]}>
        <sphereGeometry args={[0.32, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={BLUSH_PINK} roughness={0.4} />
      </mesh>
      {/* Cream Filling */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.08, 24]} />
        <meshStandardMaterial color={CREAM} roughness={0.3} />
      </mesh>
      {/* Bottom Shell */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
        <sphereGeometry args={[0.32, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        <meshStandardMaterial color={BLUSH_PINK} roughness={0.4} />
      </mesh>
    </group>
  );
}

// Floating Sparkles & Crumbs
function GoldSparkles({ count = 45 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sca = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r1 = pseudoRandom(i * 3 + 1);
      const r2 = pseudoRandom(i * 3 + 2);
      const r3 = pseudoRandom(i * 3 + 3);
      const r4 = pseudoRandom(i * 3 + 4);

      pos[i * 3] = (r1 - 0.5) * 7;
      pos[i * 3 + 1] = (r2 - 0.5) * 5 + 0.5;
      pos[i * 3 + 2] = (r3 - 0.5) * 7;
      sca[i] = r4 * 0.08 + 0.03;
    }
    return [pos, sca];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial color={GOLD_LIGHT} size={0.09} transparent opacity={0.85} sizeAttenuation />
    </points>
  );
}

// Multi-Tier Custom Cake Model
function CustomCake() {
  const cakeGroup = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cakeGroup.current) {
      // Gentle continuous rotation
      cakeGroup.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  // Pearl beads around tier bases
  const tier1Pearls = useMemo(() => {
    const count = 30;
    const radius = 1.45;
    const array = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      array.push([Math.cos(angle) * radius, -0.58, Math.sin(angle) * radius] as [number, number, number]);
    }
    return array;
  }, []);

  const tier2Pearls = useMemo(() => {
    const count = 22;
    const radius = 1.05;
    const array = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      array.push([Math.cos(angle) * radius, 0.22, Math.sin(angle) * radius] as [number, number, number]);
    }
    return array;
  }, []);

  return (
    <group ref={cakeGroup} position={[0, -0.4, 0]}>
      {/* 1. GOLD CAKE STAND */}
      {/* Stand Base */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[1.6, 1.8, 0.1, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Stand Stem */}
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[0.35, 0.5, 0.4, 32]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Stand Plate Top */}
      <mesh position={[0, -0.7, 0]}>
        <cylinderGeometry args={[1.75, 1.75, 0.1, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.25} />
      </mesh>

      {/* 2. TIER 1 (BOTTOM TIER) - Soft Cream Fondant */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[1.42, 1.42, 0.9, 48]} />
        <meshStandardMaterial color={CREAM} roughness={0.4} />
      </mesh>
      {/* Tier 1 Gold Ribbon Band */}
      <mesh position={[0, -0.5, 0]}>
        <torusGeometry args={[1.43, 0.03, 16, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Tier 1 Pearl Border */}
      {tier1Pearls.map((pos, i) => (
        <mesh key={`t1-${i}`} position={pos}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color={GOLD_LIGHT} metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* 3. TIER 2 (MIDDLE TIER) - Soft Blush Pink */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.75, 48]} />
        <meshStandardMaterial color={BLUSH_PINK} roughness={0.35} />
      </mesh>
      {/* Tier 2 Gold Drip / Scallop Accent Ring */}
      <mesh position={[0, 0.95, 0]}>
        <torusGeometry args={[1.01, 0.025, 16, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Tier 2 Pearl Border */}
      {tier2Pearls.map((pos, i) => (
        <mesh key={`t2-${i}`} position={pos}>
          <sphereGeometry args={[0.04, 12, 12]} />
          <meshStandardMaterial color={GOLD_LIGHT} metalness={0.85} roughness={0.25} />
        </mesh>
      ))}

      {/* 4. TIER 3 (TOP TIER) - Cream with Gold Leaf */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.6, 48]} />
        <meshStandardMaterial color={CREAM} roughness={0.35} />
      </mesh>
      {/* Gold Leaf Patches */}
      <mesh position={[0.42, 1.25, 0.42]} rotation={[0.2, 0.8, 0.1]}>
        <boxGeometry args={[0.22, 0.35, 0.02]} />
        <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[-0.45, 1.35, -0.3]} rotation={[-0.3, -0.6, 0.2]}>
        <boxGeometry args={[0.2, 0.25, 0.02]} />
        <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.15} />
      </mesh>

      {/* 5. TOPPER (SUGAR PEONY & GOLD MONOGRAM) */}
      {/* Peony Center */}
      <mesh position={[0, 1.62, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={GOLD_LIGHT} metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Peony Petals */}
      {[0, 1.2, 2.4, 3.6, 4.8].map((angle, i) => (
        <mesh
          key={`petal-${i}`}
          position={[Math.cos(angle) * 0.18, 1.64, Math.sin(angle) * 0.18]}
          rotation={[0.4, angle, 0.3]}
        >
          <cylinderGeometry args={[0.12, 0.02, 0.22, 16]} />
          <meshStandardMaterial color={BLUSH_PINK} roughness={0.4} />
        </mesh>
      ))}
      {/* Gold Crown Monogram Crest */}
      <mesh position={[0, 1.85, 0]}>
        <torusGeometry args={[0.16, 0.03, 12, 24]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}

// Scene Wrapper with Lighting, Floats & Controls
export default function CustomCakeScene() {
  return (
    <div className="relative size-full min-h-[380px] md:min-h-[520px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 1.2, 5.2], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Soft Warm Studio Lighting */}
        <ambientLight intensity={1.2} color="#FFF5EA" />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFFBF7" castShadow />
        <directionalLight position={[-4, 3, -3]} intensity={1.2} color="#FCE8EA" />
        <pointLight position={[0, 4, 3]} intensity={1.5} color={GOLD_LIGHT} />

        {/* Floating 3D Custom Cake */}
        <Float speed={1.8} rotationIntensity={0.2} floatIntensity={0.6} floatingRange={[-0.1, 0.1]}>
          <CustomCake />
        </Float>

        {/* Orbiting / Floating Cookies & Macarons */}
        <Float speed={2.2} rotationIntensity={0.8} floatIntensity={1.2} floatingRange={[-0.2, 0.2]}>
          <ChocChipCookie position={[-2.3, 1.1, 0.6]} rotation={[0.4, 0.2, 0.5]} />
        </Float>

        <Float speed={1.9} rotationIntensity={0.7} floatIntensity={1.0} floatingRange={[-0.15, 0.15]}>
          <SugarCookie position={[2.3, 0.9, -0.4]} rotation={[-0.3, 0.5, 0.2]} icingColor={BLUSH_PINK} />
        </Float>

        <Float speed={2.5} rotationIntensity={0.9} floatIntensity={1.4} floatingRange={[-0.25, 0.25]}>
          <Macaron position={[-2.1, -0.8, 0.8]} rotation={[0.5, -0.4, 0.3]} />
        </Float>

        <Float speed={2.0} rotationIntensity={0.6} floatIntensity={0.9} floatingRange={[-0.18, 0.18]}>
          <SugarCookie position={[2.1, -0.7, 0.7]} rotation={[0.2, -0.6, 0.4]} icingColor={GOLD} />
        </Float>

        <Float speed={2.8} rotationIntensity={1.1} floatIntensity={1.5} floatingRange={[-0.3, 0.3]}>
          <ChocChipCookie position={[0.2, 2.3, -0.8]} rotation={[-0.5, 0.8, -0.3]} />
        </Float>

        {/* Gold Shimmer Particles */}
        <GoldSparkles count={50} />

        {/* Ground Contact Shadow */}
        <ContactShadows position={[0, -1.8, 0]} opacity={0.45} scale={8} blur={2.2} far={4.5} color="#3D2B1F" />

        {/* Smooth Auto & Drag Interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={1.2}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3.2}
        />
      </Canvas>
    </div>
  );
}
