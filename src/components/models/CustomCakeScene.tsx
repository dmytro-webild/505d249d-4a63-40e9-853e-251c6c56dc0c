"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Color Palette
const GOLD = "#C5A059";
const GOLD_LIGHT = "#E8C872";
const BLUSH_PINK = "#F2D5D8";
const CREAM_FROSTING = "#FAF6F0";
const CHOC_DARK = "#2C1B10";
const COOKIE_GOLDEN = "#D99B53";
const COOKIE_CRUMB = "#C2843C";

// Procedural Texture Generators
function createButtercreamTexture(): THREE.CanvasTexture | null {
  if (typeof window === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Base mid-gray for height map
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 512);

  // Micro-fine stippling for frosting grain
  for (let i = 0; i < 35000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const val = Math.floor(115 + Math.random() * 26);
    ctx.fillStyle = `rgb(${val},${val},${val})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Soft organic spatula swirl marks
  for (let i = 0; i < 50; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const radius = 25 + Math.random() * 50;
    const grad = ctx.createRadialGradient(x, y, 2, x, y, radius);
    grad.addColorStop(0, "rgba(160, 160, 160, 0.3)");
    grad.addColorStop(0.6, "rgba(130, 130, 130, 0.12)");
    grad.addColorStop(1, "rgba(128, 128, 128, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 2);
  return texture;
}

function createCookieTexture(): THREE.CanvasTexture | null {
  if (typeof window === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Rich baked golden dough base
  ctx.fillStyle = COOKIE_GOLDEN;
  ctx.fillRect(0, 0, 512, 512);

  // Toasted crumb variance
  for (let i = 0; i < 40000; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rand = Math.random();
    if (rand > 0.65) {
      ctx.fillStyle = "rgba(165, 95, 30, 0.18)";
    } else if (rand > 0.35) {
      ctx.fillStyle = "rgba(240, 190, 125, 0.22)";
    } else {
      ctx.fillStyle = "rgba(110, 55, 15, 0.12)";
    }
    ctx.fillRect(x, y, 3, 3);
  }

  // Radial baked brown edge gradient
  const grad = ctx.createRadialGradient(256, 256, 110, 256, 256, 256);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(0.8, "rgba(140, 70, 20, 0.25)");
  grad.addColorStop(1, "rgba(100, 45, 10, 0.5)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// Single Chocolate Chip Component with realistic pointed teardrop shape
function ChocolateChip({ position, rotation, scale = 1 }: { position: [number, number, number]; rotation?: [number, number, number]; scale?: number }) {
  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Cone top for chocolate chip tip */}
      <mesh position={[0, 0.04, 0]}>
        <coneGeometry args={[0.07, 0.09, 10]} />
        <meshPhysicalMaterial color={CHOC_DARK} roughness={0.22} clearcoat={0.5} clearcoatRoughness={0.2} />
      </mesh>
      {/* Rounded chip base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.075, 0.06, 0.05, 10]} />
        <meshPhysicalMaterial color={CHOC_DARK} roughness={0.22} clearcoat={0.5} clearcoatRoughness={0.2} />
      </mesh>
    </group>
  );
}

// Realistic Artisanal Chocolate Chip Cookie
function RealisticChocChipCookie({
  position,
  rotation,
  scale = 1,
  spinSpeed = 0.3,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  spinSpeed?: number;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const cookieTex = useMemo(() => createCookieTexture(), []);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * spinSpeed;
      meshRef.current.rotation.x += delta * (spinSpeed * 0.5);
    }
  });

  // Embedded chocolate chips configuration
  const chips = useMemo(
    () => [
      { pos: [0.18, 0.08, 0.16] as [number, number, number], rot: [0.1, 0.4, -0.2] as [number, number, number], sc: 1.1 },
      { pos: [-0.2, 0.08, 0.12] as [number, number, number], rot: [-0.2, 0.8, 0.1] as [number, number, number], sc: 1.0 },
      { pos: [0.02, 0.09, -0.24] as [number, number, number], rot: [0.3, -0.3, 0.2] as [number, number, number], sc: 1.25 },
      { pos: [-0.15, 0.08, -0.16] as [number, number, number], rot: [0.1, 1.2, -0.1] as [number, number, number], sc: 0.95 },
      { pos: [0.25, 0.07, -0.1] as [number, number, number], rot: [-0.1, 0.2, 0.3] as [number, number, number], sc: 1.05 },
      { pos: [-0.06, 0.09, 0.25] as [number, number, number], rot: [0.2, -0.7, 0.1] as [number, number, number], sc: 1.15 },
      { pos: [0.0, 0.09, 0.0] as [number, number, number], rot: [0.0, 0.5, 0.0] as [number, number, number], sc: 1.3 },
    ],
    []
  );

  return (
    <group ref={meshRef} position={position} rotation={rotation} scale={scale}>
      {/* Main Cookie Body with organic wavy top */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.48, 0.52, 0.15, 32]} />
        <meshPhysicalMaterial
          map={cookieTex ?? undefined}
          bumpMap={cookieTex ?? undefined}
          bumpScale={0.025}
          color={COOKIE_GOLDEN}
          roughness={0.7}
          metalness={0.02}
        />
      </mesh>

      {/* Embedded Chocolate Chips */}
      {chips.map((chip, i) => (
        <ChocolateChip key={i} position={chip.pos} rotation={chip.rot} scale={chip.sc} />
      ))}

      {/* Baked Golden Crumbs / Texture details */}
      <mesh position={[0, 0.078, 0]}>
        <cylinderGeometry args={[0.44, 0.44, 0.01, 24]} />
        <meshStandardMaterial color={COOKIE_CRUMB} roughness={0.8} transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

// Scalloped Piped Frosting Border Ring around Tier Bases
function PipedButtercreamBorder({ radius, yPosition, count = 36, color = CREAM_FROSTING, bumpTex }: { radius: number; yPosition: number; count?: number; color?: string; bumpTex: THREE.CanvasTexture | null }) {
  const pearls = useMemo(() => {
    const array = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      array.push({
        pos: [Math.cos(angle) * radius, yPosition, Math.sin(angle) * radius] as [number, number, number],
        rot: [0, -angle, 0] as [number, number, number],
      });
    }
    return array;
  }, [count, radius, yPosition]);

  return (
    <group>
      {pearls.map((item, i) => (
        <mesh key={i} position={item.pos} rotation={item.rot} castShadow>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshPhysicalMaterial
            color={color}
            bumpMap={bumpTex ?? undefined}
            bumpScale={0.015}
            roughness={0.42}
            clearcoat={0.2}
            clearcoatRoughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

// Organic Gold Leaf Foil Accent Patches
function GoldLeafPatch({ position, rotation, scale = [0.25, 0.35, 0.02] }: { position: [number, number, number]; rotation: [number, number, number]; scale?: [number, number, number] }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial
        color={GOLD}
        metalness={0.96}
        roughness={0.12}
        clearcoat={0.6}
        clearcoatRoughness={0.15}
      />
    </mesh>
  );
}

// Sugar Peony Flower Topper with Photorealistic Petals
function SugarPeonyTopper({ position }: { position: [number, number, number] }) {
  const petals = useMemo(() => {
    const list = [];
    // Outer petals layer
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      list.push({
        pos: [Math.cos(angle) * 0.22, 0.04, Math.sin(angle) * 0.22] as [number, number, number],
        rot: [0.45, angle, 0.2] as [number, number, number],
        scale: [0.18, 0.03, 0.28] as [number, number, number],
        color: BLUSH_PINK,
      });
    }
    // Inner petals layer
    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2 + 0.3;
      list.push({
        pos: [Math.cos(angle) * 0.12, 0.09, Math.sin(angle) * 0.12] as [number, number, number],
        rot: [0.65, angle, 0.1] as [number, number, number],
        scale: [0.14, 0.025, 0.22] as [number, number, number],
        color: CREAM_FROSTING,
      });
    }
    return list;
  }, []);

  return (
    <group position={position}>
      {/* Peony Stamen / Gold Center */}
      <mesh position={[0, 0.12, 0]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshPhysicalMaterial color={GOLD_LIGHT} metalness={0.88} roughness={0.2} clearcoat={0.4} />
      </mesh>

      {/* Petals */}
      {petals.map((p, i) => (
        <mesh key={i} position={p.pos} rotation={p.rot} scale={p.scale} castShadow>
          <sphereGeometry args={[1, 16, 16]} />
          <meshPhysicalMaterial color={p.color} roughness={0.38} clearcoat={0.25} transmission={0.05} />
        </mesh>
      ))}

      {/* Delicate Gold Crown / Monogram Crest */}
      <mesh position={[0, 0.32, 0]} castShadow>
        <torusGeometry args={[0.18, 0.03, 14, 28]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.94} roughness={0.16} clearcoat={0.5} />
      </mesh>
    </group>
  );
}

// Photorealistic Multi-Tiered Custom Cake
function PhotorealisticCake() {
  const cakeGroup = useRef<THREE.Group>(null);
  const buttercreamTex = useMemo(() => createButtercreamTexture(), []);

  useFrame((state) => {
    if (cakeGroup.current) {
      // Smooth continuous 360-degree rotation
      cakeGroup.current.rotation.y = state.clock.getElapsedTime() * 0.16;
    }
  });

  return (
    <group ref={cakeGroup} position={[0, -0.45, 0]}>

      {/* 1. ELEGANT GOLD PEDESTAL CAKE STAND */}
      {/* Base Disc */}
      <mesh position={[0, -1.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 1.75, 0.12, 64]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.92} roughness={0.18} clearcoat={0.4} />
      </mesh>
      {/* Stem Flute */}
      <mesh position={[0, -0.96, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.52, 0.42, 32]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.92} roughness={0.18} clearcoat={0.4} />
      </mesh>
      {/* Stand Top Plate */}
      <mesh position={[0, -0.71, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.72, 1.72, 0.1, 64]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.9} roughness={0.2} clearcoat={0.3} />
      </mesh>
      {/* Cake Board Under Tier 1 */}
      <mesh position={[0, -0.63, 0]}>
        <cylinderGeometry args={[1.52, 1.52, 0.06, 64]} />
        <meshPhysicalMaterial color={CREAM_FROSTING} roughness={0.3} />
      </mesh>

      {/* 2. BOTTOM TIER (Tier 1) - Smooth Textured Cream Buttercream */}
      <mesh position={[0, -0.16, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.45, 1.45, 0.88, 64]} />
        <meshPhysicalMaterial
          color={CREAM_FROSTING}
          bumpMap={buttercreamTex ?? undefined}
          bumpScale={0.016}
          roughness={0.44}
          metalness={0.02}
          clearcoat={0.18}
          clearcoatRoughness={0.4}
        />
      </mesh>
      {/* Tier 1 Gold Ribbon Trim */}
      <mesh position={[0, -0.52, 0]}>
        <torusGeometry args={[1.46, 0.028, 16, 64]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.94} roughness={0.15} />
      </mesh>
      {/* Tier 1 Piped Buttercream Pearl Border */}
      <PipedButtercreamBorder radius={1.47} yPosition={-0.58} count={34} color={CREAM_FROSTING} bumpTex={buttercreamTex} />

      {/* 3. MIDDLE TIER (Tier 2) - Blush Pink Velvet Buttercream */}
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.04, 1.04, 0.76, 64]} />
        <meshPhysicalMaterial
          color={BLUSH_PINK}
          bumpMap={buttercreamTex ?? undefined}
          bumpScale={0.018}
          roughness={0.4}
          metalness={0.02}
          clearcoat={0.22}
          clearcoatRoughness={0.35}
        />
      </mesh>
      {/* Tier 2 Gold Scalloped Ring Accent */}
      <mesh position={[0, 0.94, 0]}>
        <torusGeometry args={[1.05, 0.024, 16, 64]} />
        <meshPhysicalMaterial color={GOLD} metalness={0.94} roughness={0.15} />
      </mesh>
      {/* Tier 2 Piped Frosting Border */}
      <PipedButtercreamBorder radius={1.06} yPosition={0.22} count={26} color={BLUSH_PINK} bumpTex={buttercreamTex} />

      {/* 4. TOP TIER (Tier 3) - Cream Buttercream with Gold Leaf Flakes */}
      <mesh position={[0, 1.24, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.68, 0.68, 0.62, 64]} />
        <meshPhysicalMaterial
          color={CREAM_FROSTING}
          bumpMap={buttercreamTex ?? undefined}
          bumpScale={0.015}
          roughness={0.42}
          metalness={0.02}
          clearcoat={0.2}
          clearcoatRoughness={0.4}
        />
      </mesh>
      {/* Tier 3 Piped Border */}
      <PipedButtercreamBorder radius={0.69} yPosition={0.95} count={18} color={CREAM_FROSTING} bumpTex={buttercreamTex} />

      {/* Authentic Gold Leaf Foil Patches on Top & Middle Tiers */}
      <GoldLeafPatch position={[0.48, 1.26, 0.45]} rotation={[0.2, 0.7, 0.15]} scale={[0.24, 0.38, 0.015]} />
      <GoldLeafPatch position={[-0.49, 1.34, -0.32]} rotation={[-0.25, -0.6, 0.2]} scale={[0.2, 0.28, 0.015]} />
      <GoldLeafPatch position={[0.78, 0.62, -0.62]} rotation={[0.1, -0.9, -0.1]} scale={[0.3, 0.42, 0.015]} />
      <GoldLeafPatch position={[-0.82, 0.54, 0.58]} rotation={[-0.15, 0.8, 0.25]} scale={[0.26, 0.35, 0.015]} />

      {/* 5. SUGAR PEONY FLOWER & CREST TOPPER */}
      <SugarPeonyTopper position={[0, 1.56, 0]} />

    </group>
  );
}

// Pure pseudo-random generator
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Ambient Floating Gold Sparkles
function FloatingGoldDust({ count = 50 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sca = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r1 = pseudoRandom(i * 3 + 1);
      const r2 = pseudoRandom(i * 3 + 2);
      const r3 = pseudoRandom(i * 3 + 3);
      const r4 = pseudoRandom(i * 3 + 4);

      pos[i * 3] = (r1 - 0.5) * 7.5;
      pos[i * 3 + 1] = (r2 - 0.5) * 5.5 + 0.4;
      pos[i * 3 + 2] = (r3 - 0.5) * 7.5;
      sca[i] = r4 * 0.08 + 0.04;
    }
    return [pos, sca];
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.06;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-scale" args={[scales, 1]} />
      </bufferGeometry>
      <pointsMaterial color={GOLD_LIGHT} size={0.08} transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

// Master Scene Export with Soft Studio Lighting & Responsive Framing
export default function CustomCakeScene() {
  return (
    <div className="relative size-full min-h-[380px] md:min-h-[520px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0.4, 5.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Soft Warm Studio Lighting */}
        <ambientLight intensity={1.1} color="#FFF7EE" />

        {/* Primary Key Light (Soft Warm Studio Light with Cast Shadow) */}
        <directionalLight
          position={[4.5, 6.5, 5]}
          intensity={2.4}
          color="#FFFDF7"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />

        {/* Secondary Soft Fill Light (Blush Pink Ambient Fill) */}
        <directionalLight position={[-4.5, 3.5, -2.5]} intensity={1.3} color="#FDE8EA" />

        {/* Rim / Back Light for Gold Shimmer & Frosting Edges */}
        <directionalLight position={[0, 4, -5]} intensity={2.0} color="#FFFDF5" />

        {/* Top Spotlight for Topper & Gold Leaf Sparkle */}
        <pointLight position={[0, 4.5, 2.5]} intensity={1.6} color={GOLD_LIGHT} />

        {/* 3D Photorealistic Cake */}
        <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.4} floatingRange={[-0.08, 0.08]}>
          <PhotorealisticCake />
        </Float>

        {/* Orbiting / Floating Realistic Chocolate Chip Cookies around the Cake */}
        <Float speed={2.2} rotationIntensity={0.7} floatIntensity={1.1} floatingRange={[-0.18, 0.18]}>
          <RealisticChocChipCookie
            position={[-2.35, 1.15, 0.5]}
            rotation={[0.4, 0.3, 0.5]}
            scale={1.1}
            spinSpeed={0.35}
          />
        </Float>

        <Float speed={1.9} rotationIntensity={0.6} floatIntensity={0.9} floatingRange={[-0.15, 0.15]}>
          <RealisticChocChipCookie
            position={[2.3, 0.85, -0.4]}
            rotation={[-0.3, 0.6, 0.2]}
            scale={1.05}
            spinSpeed={-0.28}
          />
        </Float>

        <Float speed={2.6} rotationIntensity={0.9} floatIntensity={1.3} floatingRange={[-0.22, 0.22]}>
          <RealisticChocChipCookie
            position={[-2.15, -0.75, 0.7]}
            rotation={[0.5, -0.4, 0.3]}
            scale={0.95}
            spinSpeed={0.42}
          />
        </Float>

        <Float speed={2.0} rotationIntensity={0.65} floatIntensity={0.85} floatingRange={[-0.16, 0.16]}>
          <RealisticChocChipCookie
            position={[2.2, -0.65, 0.6]}
            rotation={[0.2, -0.5, 0.4]}
            scale={1.0}
            spinSpeed={-0.3}
          />
        </Float>

        <Float speed={2.7} rotationIntensity={1.0} floatIntensity={1.4} floatingRange={[-0.25, 0.25]}>
          <RealisticChocChipCookie
            position={[0.3, 2.25, -0.7]}
            rotation={[-0.5, 0.7, -0.3]}
            scale={0.9}
            spinSpeed={0.38}
          />
        </Float>

        {/* Ambient Gold Shimmer Dust */}
        <FloatingGoldDust count={55} />

        {/* Natural Ground Contact Shadow */}
        <ContactShadows
          position={[0, -1.82, 0]}
          opacity={0.5}
          scale={8.5}
          blur={2.4}
          far={4.8}
          color="#3D2B1F"
        />

        {/* Slow Smooth 360-Degree Rotation & User Orbit */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.9}
          maxPolarAngle={Math.PI / 1.75}
          minPolarAngle={Math.PI / 3.2}
        />
      </Canvas>
    </div>
  );
}
