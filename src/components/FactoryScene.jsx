import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Html,
  OrbitControls,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";

function createBeltTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const context = canvas.getContext("2d");
  if (!context) return null;

  context.fillStyle = "#1f2937";
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let index = 0; index < 16; index += 1) {
    context.fillStyle = index % 2 === 0 ? "#111827" : "#374151";
    context.fillRect(index * 16, 0, 10, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 1);
  texture.anisotropy = 8;
  return texture;
}

function Floor() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 24]} />
        <meshStandardMaterial
          color="#0e1626"
          roughness={0.95}
          metalness={0.02}
        />
      </mesh>
      <gridHelper
        args={[36, 36, "#1f3551", "#122033"]}
        position={[0, 0.01, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -3]}>
        <planeGeometry args={[26, 0.3]} />
        <meshStandardMaterial
          color="#133454"
          emissive="#0d4e7a"
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}

function Backdrop() {
  return (
    <group>
      <mesh position={[0, 4, -12]} receiveShadow>
        <boxGeometry args={[34, 8, 0.4]} />
        <meshStandardMaterial color="#0f1b2f" roughness={0.95} />
      </mesh>
      <mesh position={[-17, 4, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[24, 8, 0.4]} />
        <meshStandardMaterial color="#0c1728" roughness={0.95} />
      </mesh>
      <mesh position={[17, 4, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[24, 8, 0.4]} />
        <meshStandardMaterial color="#0c1728" roughness={0.95} />
      </mesh>
      {[-10, -5, 0, 5, 10].map((x) => (
        <mesh key={x} position={[x, 7.5, -11.6]}>
          <boxGeometry args={[0.35, 0.35, 22]} />
          <meshStandardMaterial color="#23334d" />
        </mesh>
      ))}
      {[-10, 0, 10].map((x) => (
        <mesh key={`light-${x}`} position={[x, 7.2, -6]}>
          <boxGeometry args={[0.5, 0.06, 1.3]} />
          <meshStandardMaterial
            color="#dbeafe"
            emissive="#7dd3fc"
            emissiveIntensity={1.8}
          />
        </mesh>
      ))}
      <mesh position={[0, 3.2, -11.5]}>
        <boxGeometry args={[8, 1.2, 0.08]} />
        <meshStandardMaterial
          color="#08111e"
          emissive="#0ea5e9"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

function Machine({ position, running }) {
  const gearRef = useRef();
  const pistonRef = useRef();
  const glowRef = useRef();

  useFrame((state, delta) => {
    if (gearRef.current) {
      gearRef.current.rotation.z += delta * (running ? 2.6 : 0.4);
    }
    if (pistonRef.current) {
      const phase = state.clock.elapsedTime * (running ? 5.5 : 1.5);
      pistonRef.current.position.y =
        1.1 + Math.sin(phase) * (running ? 0.22 : 0.06);
    }
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = running ? 2.2 : 0.6;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[2.2, 0.9, 1.5]} />
        <meshStandardMaterial
          color="#34475f"
          metalness={0.55}
          roughness={0.35}
        />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <boxGeometry args={[1.75, 1.15, 1.15]} />
        <meshStandardMaterial
          color="#5f738a"
          metalness={0.65}
          roughness={0.25}
        />
      </mesh>
      <mesh ref={gearRef} position={[0.92, 1.55, 0.68]} castShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.16, 10]} />
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.9}
          roughness={0.12}
        />
      </mesh>
      <mesh ref={pistonRef} position={[-0.48, 1.15, -0.05]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 0.9, 10]} />
        <meshStandardMaterial color="#ef4444" metalness={0.7} roughness={0.2} />
      </mesh>
      <mesh ref={glowRef} position={[0, 2.04, 0.03]}>
        <sphereGeometry args={[0.12, 18, 18]} />
        <meshStandardMaterial
          color={running ? "#34d399" : "#64748b"}
          emissive={running ? "#34d399" : "#0f172a"}
          emissiveIntensity={running ? 2 : 0.4}
        />
      </mesh>
      <Html position={[0, 2.35, 0]} center transform>
        <div className={`scene-label machine ${running ? "active" : ""}`}>
          Machine core
        </div>
      </Html>
    </group>
  );
}

function Worker({ position, index, running }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const elapsed = state.clock.elapsedTime;
    ref.current.position.y =
      position[1] + Math.sin(elapsed * 2.5 + index) * 0.06;
    ref.current.rotation.y = Math.sin(elapsed * 1.8 + index * 0.7) * 0.35;
    if (running) {
      ref.current.position.x =
        position[0] + Math.sin(elapsed * 3.2 + index) * 0.12;
      ref.current.position.z =
        position[2] + Math.cos(elapsed * 2.7 + index) * 0.08;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[0.44, 0.72, 0.34]} />
        <meshStandardMaterial
          color={index % 2 === 0 ? "#2563eb" : "#0f766e"}
          roughness={0.55}
        />
      </mesh>
      <mesh position={[0, 1.27, 0]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#f8d39d" roughness={0.78} />
      </mesh>
      <mesh position={[0, 1.42, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.1, 10]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>
      <mesh position={[-0.1, 0.22, 0]} castShadow>
        <boxGeometry args={[0.14, 0.42, 0.14]} />
        <meshStandardMaterial color="#172554" />
      </mesh>
      <mesh position={[0.1, 0.22, 0]} castShadow>
        <boxGeometry args={[0.14, 0.42, 0.14]} />
        <meshStandardMaterial color="#172554" />
      </mesh>
      <mesh position={[-0.26, 0.92, 0]} castShadow>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0.26, 0.92, 0]} castShadow>
        <boxGeometry args={[0.12, 0.5, 0.12]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
}

function ConveyorBelt({ running }) {
  const beltRef = useRef();
  const beltTexture = useMemo(() => createBeltTexture(), []);

  useFrame((state, delta) => {
    if (beltTexture) {
      beltTexture.offset.x -= delta * (running ? 0.8 : 0.08);
    }
    if (beltRef.current) {
      beltRef.current.rotation.z =
        Math.sin(state.clock.elapsedTime * 0.6) * 0.01;
    }
  });

  return (
    <group position={[0, 0.18, 4.5]}>
      <mesh ref={beltRef} position={[0, 0.16, 0]} castShadow>
        <boxGeometry args={[13.5, 0.18, 1.2]} />
        <meshStandardMaterial
          map={beltTexture || null}
          color="#1f2937"
          metalness={0.18}
          roughness={0.72}
        />
      </mesh>
      {[-6, -3, 0, 3, 6].map((x) => (
        <mesh key={x} position={[x, 0.04, 0]} castShadow>
          <boxGeometry args={[0.16, 0.34, 1.35]} />
          <meshStandardMaterial
            color="#39465a"
            metalness={0.35}
            roughness={0.45}
          />
        </mesh>
      ))}
      {[-6.7, 6.7].map((x) => (
        <mesh
          key={`roller-${x}`}
          position={[x, 0.15, 0]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <cylinderGeometry args={[0.2, 0.2, 1.35, 12]} />
          <meshStandardMaterial
            color="#6b7280"
            metalness={0.75}
            roughness={0.22}
          />
        </mesh>
      ))}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[13.3, 0.03, 1.1]} />
        <meshStandardMaterial
          color="#38bdf8"
          transparent
          opacity={0.12}
          emissive="#38bdf8"
          emissiveIntensity={0.45}
        />
      </mesh>
      <Html position={[0, 1.15, 0]} center transform>
        <div className={`scene-label belt ${running ? "active" : ""}`}>
          Production line
        </div>
      </Html>
    </group>
  );
}

function ProductCrate({ index, running }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const elapsed = state.clock.elapsedTime;
    const distance = (elapsed * (running ? 2.15 : 0.25) + index * 1.5) % 12;
    ref.current.position.x = -6 + distance;
    ref.current.position.y = 0.43 + Math.sin(elapsed * 4 + index) * 0.06;
    ref.current.rotation.y = elapsed * 0.8 + index;
  });

  return (
    <mesh ref={ref} position={[-6, 0.43, 4.5]} castShadow>
      <boxGeometry args={[0.48, 0.48, 0.48]} />
      <meshStandardMaterial
        color={index % 2 === 0 ? "#7c3aed" : "#22c55e"}
        metalness={0.28}
        roughness={0.48}
      />
    </mesh>
  );
}

function Warehouse({ load, running }) {
  const crates = useMemo(() => {
    const total = Math.min(24, Math.max(8, load));
    const positions = [];
    for (let index = 0; index < total; index += 1) {
      const column = index % 4;
      const row = Math.floor(index / 4);
      const layer = Math.floor(index / 12);
      positions.push([
        8.6 + column * 0.6,
        0.28 + layer * 0.52,
        -5.4 + row * 0.65,
      ]);
    }
    return positions;
  }, [load]);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[9.2, 0.015, -5.3]}>
        <planeGeometry args={[4.4, 4.4]} />
        <meshStandardMaterial color="#101b2d" transparent opacity={0.65} />
      </mesh>
      <mesh position={[10.6, 1.65, -7.8]} castShadow>
        <boxGeometry args={[1.5, 0.55, 0.08]} />
        <meshStandardMaterial
          color="#22324b"
          emissive="#38bdf8"
          emissiveIntensity={0.45}
        />
      </mesh>
      {crates.map((position, index) => (
        <mesh key={index} position={position} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#a78bfa" : "#60a5fa"}
            roughness={0.45}
            metalness={0.15}
          />
        </mesh>
      ))}
      <Html position={[10.4, 2.3, -7.4]} center transform>
        <div className={`scene-label warehouse ${running ? "active" : ""}`}>
          Warehouse
        </div>
      </Html>
    </group>
  );
}

function StatusBanner({ level, economy }) {
  return (
    <Html position={[0, 5.1, -1.5]} center transform>
      <div className="scene-banner glass-panel">
        <span>{level.conceptTag}</span>
        <strong>${economy.surplusValue.toLocaleString()} surplus</strong>
      </div>
    </Html>
  );
}

export default function FactoryScene({ level, params, economy, isRunning }) {
  const workerPositions = useMemo(() => {
    const count = Math.min(18, Math.max(3, Math.round(params.workers)));
    return Array.from({ length: count }, (_, index) => {
      const row = Math.floor(index / 6);
      const col = index % 6;
      return [-8 + col * 1.6, 0, -1.7 + row * 1.8];
    });
  }, [params.workers]);

  const machinePositions = useMemo(() => {
    const count = Math.min(5, Math.max(2, Math.round(params.productivity / 2)));
    return Array.from({ length: count }, (_, index) => [
      -7.2 + index * 3.6,
      0,
      -6.7,
    ]);
  }, [params.productivity]);

  const productCount = Math.min(
    10,
    Math.max(3, Math.round(economy.unitsProduced / 120)),
  );
  const warehouseLoad = Math.round(economy.unitsProduced / 8);

  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [14.5, 11.2, 17.5], fov: 42 }}
      style={{
        background: "linear-gradient(180deg, #08111f 0%, #0b1322 100%)",
      }}
    >
      <color attach="background" args={["#08111f"]} />
      <fog attach="fog" args={["#08111f", 22, 54]} />

      <ambientLight intensity={0.24} />
      <hemisphereLight
        skyColor="#9be7ff"
        groundColor="#0f172a"
        intensity={0.55}
      />
      <directionalLight
        position={[10, 16, 7]}
        intensity={1.55}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight
        position={[-8, 5, -5]}
        intensity={0.4}
        color="#60a5fa"
      />
      <pointLight position={[0, 4, 7]} intensity={1.3} color="#22d3ee" />
      <pointLight position={[-9, 3, -5]} intensity={0.55} color="#f59e0b" />

      <Environment preset="warehouse" />
      <Sparkles
        count={32}
        scale={[18, 6, 18]}
        size={1.8}
        speed={0.12}
        color="#7dd3fc"
        opacity={0.12}
      />
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.55}
        width={20}
        height={20}
        blur={2.8}
        far={6}
      />

      <Float speed={1.2} rotationIntensity={0.05} floatIntensity={0.15}>
        <StatusBanner level={level} economy={economy} />
      </Float>

      <Floor />
      <Backdrop />
      <ConveyorBelt running={isRunning} />

      {machinePositions.map((position, index) => (
        <Machine
          key={`machine-${index}`}
          position={position}
          running={isRunning}
        />
      ))}

      {workerPositions.map((position, index) => (
        <Worker
          key={`worker-${index}`}
          position={position}
          index={index}
          running={isRunning}
        />
      ))}

      {Array.from({ length: productCount }, (_, index) => (
        <ProductCrate
          key={`crate-${index}`}
          index={index}
          running={isRunning}
        />
      ))}

      <Warehouse load={warehouseLoad} running={isRunning} />

      <Html position={[-9.3, 2.2, -1.8]} center transform>
        <div className="scene-label worker-zone">Workers</div>
      </Html>

      <Html position={[0, 2.9, -6.2]} center transform>
        <div className="scene-label machine-zone">Machine zone</div>
      </Html>

      <OrbitControls
        enablePan={false}
        minPolarAngle={0.35}
        maxPolarAngle={1.16}
        minDistance={11}
        maxDistance={24}
        target={[0, 2.1, -1.5]}
      />
    </Canvas>
  );
}
