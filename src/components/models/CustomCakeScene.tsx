"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

// Colors for elegant all-white wedding cake theme
const FONDANT_WHITE = "#FAF9F6";
const FONDANT_CREAM = "#F5F3EF";
const PETAL_WHITE = "#FFFFFF";
const PEARL_WHITE = "#FFFFFF";
const RIBBON_WHITE = "#F0ECE7";
const SILVER_STAND = "#E2E8F0";

// Deterministic pseudo-random number generator
function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

// Procedural Fondant Texture Generator
function createFondantTexture(): THREE.CanvasTexture | null {
  if (typeof window === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 512, 512);

  // Micro fondant grain bump map
  for (let i = 0; i < 30000; i++) {
    const x = pseudoRandom(i * 3 + 1) * 512;
    const y = pseudoRandom(i * 3 + 2) * 512;
    const val = Math.floor(122 + pseudoRandom(i * 3 + 3) * 12);
    ctx.fillStyle = `rgb(${val},${val},${val})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 2);
  return texture;
}

// 1. Single 3D Sugar Flower Component (realistic white petals with central pearl)
function SugarFlower({
  scale = 1,
  petalCount = 6,
}: {
  scale?: number;
  petalCount?: number;
}) {
  const outerPetals = useMemo(() => {
    const list = [];
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      list.push({
        pos: [Math.cos(angle) * 0.12, 0.02, Math.sin(angle) * 0.12] as [number, number, number],
        rot: [0.35, angle, 0.15] as [number, number, number],
        scale: [0.12, 0.02, 0.18] as [number, number, number],
      });
    }
    return list;
  }, [petalCount]);

  const innerPetals = useMemo(() => {
    const list = [];
    const count = Math.max(3, petalCount - 1);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + 0.3;
      list.push({
        pos: [Math.cos(angle) * 0.06, 0.05, Math.sin(angle) * 0.06] as [number, number, number],
        rot: [0.6, angle, 0.1] as [number, number, number],
        scale: [0.09, 0.018, 0.13] as [number, number, number],
      });
    }
    return list;
  }, [petalCount]);

  return (
    <group scale={scale}>
      {/* Outer Petals Layer */}
      {outerPetals.map((p, i) => (
        <mesh key={`out-${i}`} position={p.pos} rotation={p.rot} scale={p.scale} castShadow>
          <sphereGeometry args={[1, 16, 16]} />
          <meshPhysicalMaterial
            color={PETAL_WHITE}
            roughness={0.3}
            clearcoat={0.3}
            clearcoatRoughness={0.2}
            transmission={0.03}
          />
        </mesh>
      ))}

      {/* Inner Petals Layer */}
      {innerPetals.map((p, i) => (
        <mesh key={`in-${i}`} position={p.pos} rotation={p.rot} scale={p.scale} castShadow>
          <sphereGeometry args={[1, 14, 14]} />
          <meshPhysicalMaterial
            color={PETAL_WHITE}
            roughness={0.28}
            clearcoat={0.35}
            clearcoatRoughness={0.15}
          />
        </mesh>
      ))}

      {/* Center Shiny Edible Pearl */}
      <mesh position={[0, 0.06, 0]}>
        <sphereGeometry args={[0.045, 14, 14]} />
        <meshPhysicalMaterial
          color={PEARL_WHITE}
          roughness={0.12}
          metalness={0.08}
          clearcoat={0.95}
          clearcoatRoughness={0.08}
        />
      </mesh>
    </group>
  );
}

// 2. Pearl Garlands (Swags) draped around a tier radius
function PearlGarlandSwags({
  radius,
  yPos,
  swagCount = 6,
  pearlsPerSwag = 9,
  swagDepth = 0.12,
}: {
  radius: number;
  yPos: number;
  swagCount?: number;
  pearlsPerSwag?: number;
  swagDepth?: number;
}) {
  const pearlNodes = useMemo(() => {
    const list = [];
    const anglePerSwag = (Math.PI * 2) / swagCount;

    for (let s = 0; s < swagCount; s++) {
      const startAngle = s * anglePerSwag;
      const endAngle = (s + 1) * anglePerSwag;

      for (let p = 0; p <= pearlsPerSwag; p++) {
        const t = p / pearlsPerSwag; // 0 to 1
        const currAngle = startAngle + t * (endAngle - startAngle);
        // Parabolic dip for swag curve
        const dip = Math.sin(t * Math.PI) * swagDepth;

        const currentRadius = radius + 0.02;
        const x = Math.cos(currAngle) * currentRadius;
        const z = Math.sin(currAngle) * currentRadius;
        const y = yPos - dip;

        list.push({
          pos: [x, y, z] as [number, number, number],
          size: p === 0 || p === pearlsPerSwag ? 0.035 : 0.028,
        });
      }
    }
    return list;
  }, [radius, yPos, swagCount, pearlsPerSwag, swagDepth]);

  return (
    <group>
      {pearlNodes.map((node, i) => (
        <mesh key={i} position={node.pos} castShadow>
          <sphereGeometry args={[node.size, 12, 12]} />
          <meshPhysicalMaterial
            color={PEARL_WHITE}
            roughness={0.15}
            metalness={0.05}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3. Delicate Lace Piping Scallop Border
function LacePipingBorder({
  radius,
  yPos,
  count = 36,
}: {
  radius: number;
  yPos: number;
  count?: number;
}) {
  const pearls = useMemo(() => {
    const list = [];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      list.push([Math.cos(angle) * (radius + 0.015), yPos, Math.sin(angle) * (radius + 0.015)] as [
        number,
        number,
        number,
      ]);
    }
    return list;
  }, [radius, yPos, count]);

  return (
    <group>
      {pearls.map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshPhysicalMaterial color={FONDANT_WHITE} roughness={0.4} clearcoat={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// 4. Diagonal Cascade of White Sugar Flowers
function DiagonalFlowerCascade() {
  const flowerCluster = useMemo(() => {
    const items = [];
    const steps = 42;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps; // 0 (top) to 1 (bottom)

      // Vertical position curve from top top (y = 1.62) down to cake board (y = -1.15)
      const y = 1.62 - t * 2.77;

      // Radius matching 5-tier profile
      let r = 0.44;
      if (t > 0.18 && t <= 0.38) r = 0.63;
      else if (t > 0.38 && t <= 0.58) r = 0.83;
      else if (t > 0.58 && t <= 0.78) r = 1.06;
      else if (t > 0.78) r = 1.31;

      // Diagonal spiral angle (top-right to bottom-left)
      const angle = 0.45 - t * 1.45;

      const px = Math.cos(angle) * (r + 0.04);
      const pz = Math.sin(angle) * (r + 0.04);

      const rotY = -angle + Math.PI / 2;
      const rotX = 0.2 + Math.sin(t * Math.PI) * 0.15;
      const rotZ = (pseudoRandom(i * 11 + 1) - 0.5) * 0.3;

      const baseScale = 0.85 + Math.sin(t * Math.PI) * 0.55;
      const scale = baseScale * (0.8 + pseudoRandom(i * 11 + 2) * 0.4);
      const petalCount = Math.floor(5 + pseudoRandom(i * 11 + 3) * 2);

      items.push({
        pos: [px, y, pz] as [number, number, number],
        rot: [rotX, rotY, rotZ] as [number, number, number],
        scale,
        petalCount,
      });

      // Accent smaller flowers along cascade
      if (i % 2 === 0) {
        const offsetAngle = angle + (pseudoRandom(i * 11 + 4) > 0.5 ? 0.18 : -0.18);
        const offsetY = y + (pseudoRandom(i * 11 + 5) - 0.5) * 0.08;
        const ax = Math.cos(offsetAngle) * (r + 0.03);
        const az = Math.sin(offsetAngle) * (r + 0.03);

        items.push({
          pos: [ax, offsetY, az] as [number, number, number],
          rot: [rotX * 0.8, -offsetAngle + Math.PI / 2, rotZ] as [number, number, number],
          scale: scale * 0.55,
          petalCount: 5,
        });
      }
    }

    // Top Crown Flower Cluster on Tier 1
    const crownAngles = [0, 1.2, 2.4, 3.6, 4.8];
    crownAngles.forEach((a, idx) => {
      items.push({
        pos: [Math.cos(a) * 0.18, 1.55 + idx * 0.04, Math.sin(a) * 0.18] as [number, number, number],
        rot: [0.4, -a, 0.2] as [number, number, number],
        scale: 1.1 - idx * 0.08,
        petalCount: 6,
      });
    });

    return items;
  }, []);

  return (
    <group>
      {flowerCluster.map((item, i) => (
        <group key={i} position={item.pos} rotation={item.rot}>
          <SugarFlower scale={item.scale} petalCount={item.petalCount} />
        </group>
      ))}
    </group>
  );
}

// 5. Main 5-Tier Photorealistic Wedding Cake Assembly
function Photorealistic5TierWeddingCake() {
  const cakeGroupRef = useRef<THREE.Group>(null);
  const fondantTex = useMemo(() => createFondantTexture(), []);

  useFrame((_state, delta) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={cakeGroupRef} position={[0, -0.05, 0]}>

      {/* --- SILVER METALLIC PEDESTAL CAKE STAND --- */}
      {/* Stand Base Ring */}
      <mesh position={[0, -1.52, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.65, 0.08, 64]} />
        <meshPhysicalMaterial
          color={SILVER_STAND}
          metalness={0.96}
          roughness={0.12}
          clearcoat={0.7}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Stand Fluted Stem */}
      <mesh position={[0, -1.36, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.62, 0.24, 48]} />
        <meshPhysicalMaterial
          color={SILVER_STAND}
          metalness={0.96}
          roughness={0.12}
          clearcoat={0.7}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* Stand Top Pedestal Plate */}
      <mesh position={[0, -1.21, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.58, 1.58, 0.06, 64]} />
        <meshPhysicalMaterial
          color={SILVER_STAND}
          metalness={0.95}
          roughness={0.14}
          clearcoat={0.6}
          clearcoatRoughness={0.12}
        />
      </mesh>

      {/* --- ELEGANT WHITE FONDANT CAKE BOARD --- */}
      <mesh position={[0, -1.14, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.44, 1.44, 0.08, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_WHITE}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.012}
          roughness={0.35}
          clearcoat={0.15}
        />
      </mesh>
      <LacePipingBorder radius={1.44} yPos={-1.10} count={48} />

      {/* --- TIER 5 (BOTTOM TIER - WIDEST) --- */}
      <mesh position={[0, -0.82, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.28, 1.28, 0.54, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_WHITE}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.015}
          roughness={0.38}
          clearcoat={0.15}
        />
      </mesh>
      {/* Tier 5 Satin Ribbon Base Trim */}
      <mesh position={[0, -1.07, 0]}>
        <torusGeometry args={[1.29, 0.02, 16, 64]} />
        <meshPhysicalMaterial color={RIBBON_WHITE} roughness={0.25} clearcoat={0.3} />
      </mesh>
      <LacePipingBorder radius={1.29} yPos={-1.07} count={42} />

      {/* --- TIER 4 --- */}
      <mesh position={[0, -0.29, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.04, 1.04, 0.52, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_CREAM}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.015}
          roughness={0.38}
          clearcoat={0.15}
        />
      </mesh>
      {/* Tier 4 Satin Ribbon Base Trim */}
      <mesh position={[0, -0.53, 0]}>
        <torusGeometry args={[1.05, 0.018, 16, 64]} />
        <meshPhysicalMaterial color={RIBBON_WHITE} roughness={0.25} clearcoat={0.3} />
      </mesh>
      {/* Draped Pearl Garlands / Swags around Tier 4 */}
      <PearlGarlandSwags radius={1.04} yPos={-0.18} swagCount={6} pearlsPerSwag={9} swagDepth={0.14} />

      {/* --- TIER 3 (MIDDLE TIER) --- */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.82, 0.82, 0.50, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_WHITE}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.015}
          roughness={0.38}
          clearcoat={0.15}
        />
      </mesh>
      {/* Tier 3 Satin Ribbon Base Trim */}
      <mesh position={[0, -0.01, 0]}>
        <torusGeometry args={[0.83, 0.018, 16, 64]} />
        <meshPhysicalMaterial color={RIBBON_WHITE} roughness={0.25} clearcoat={0.3} />
      </mesh>
      <LacePipingBorder radius={0.83} yPos={-0.01} count={32} />

      {/* --- TIER 2 --- */}
      <mesh position={[0, 0.73, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.62, 0.50, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_CREAM}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.015}
          roughness={0.38}
          clearcoat={0.15}
        />
      </mesh>
      {/* Tier 2 Satin Ribbon Base Trim */}
      <mesh position={[0, 0.50, 0]}>
        <torusGeometry args={[0.63, 0.016, 16, 64]} />
        <meshPhysicalMaterial color={RIBBON_WHITE} roughness={0.25} clearcoat={0.3} />
      </mesh>
      {/* Draped Pearl Garlands / Swags around Tier 2 */}
      <PearlGarlandSwags radius={0.62} yPos={0.82} swagCount={5} pearlsPerSwag={8} swagDepth={0.12} />

      {/* --- TIER 1 (TOP TIER - SLIMMEST & TALLEST) --- */}
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.43, 0.43, 0.54, 64]} />
        <meshPhysicalMaterial
          color={FONDANT_WHITE}
          bumpMap={fondantTex ?? undefined}
          bumpScale={0.015}
          roughness={0.38}
          clearcoat={0.15}
        />
      </mesh>
      {/* Tier 1 Satin Ribbon Base Trim */}
      <mesh position={[0, 1.00, 0]}>
        <torusGeometry args={[0.44, 0.016, 16, 64]} />
        <meshPhysicalMaterial color={RIBBON_WHITE} roughness={0.25} clearcoat={0.3} />
      </mesh>

      {/* --- DIAGONAL WHITE SUGAR FLOWER CASCADE --- */}
      <DiagonalFlowerCascade />

    </group>
  );
}

// Master Canvas Export
export default function CustomCakeScene() {
  return (
    <div className="relative size-full min-h-[380px] md:min-h-[520px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0.1, 5.8], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Soft Warm Studio Lighting */}
        <ambientLight intensity={1.3} color="#FFFBF7" />

        {/* Primary Key Light */}
        <directionalLight
          position={[4.8, 6.0, 5.0]}
          intensity={2.2}
          color="#FFFFFF"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />

        {/* Soft Fill Light */}
        <directionalLight position={[-4.5, 3.5, -2.0]} intensity={1.1} color="#F7F5F0" />

        {/* Rim Light */}
        <directionalLight position={[0, 5.0, -4.5]} intensity={1.6} color="#FFFFFF" />

        {/* Top Spotlight */}
        <pointLight position={[0.5, 4.5, 2.5]} intensity={1.4} color="#FFFDF9" />

        {/* 3D Photorealistic 5-Tier Wedding Cake */}
        <Photorealistic5TierWeddingCake />

        {/* Natural Ground Contact Shadow under Silver Stand */}
        <ContactShadows
          position={[0, -1.60, 0]}
          opacity={0.45}
          scale={7.5}
          blur={2.2}
          far={4.5}
          color="#2A2421"
        />

        {/* Smooth 360-Degree Rotation & Interactive Touch/Mouse Controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 1.7}
          minPolarAngle={Math.PI / 3.4}
        />
      </Canvas>
    </div>
  );
}
