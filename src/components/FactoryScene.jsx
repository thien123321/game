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

  context.fillStyle = "#374151";
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (let index = 0; index < 16; index += 1) {
    context.fillStyle = index % 2 === 0 ? "#1f2937" : "#4b5563";
    context.fillRect(index * 16, 0, 10, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 1);
  texture.anisotropy = 8;
  return texture;
}

function Tree({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.4, 3, 7]} />
        <meshStandardMaterial color="#78350f" roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.5, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2, 1]} />
        <meshStandardMaterial color="#22c55e" roughness={0.8} />
      </mesh>
      <mesh position={[1, 4.5, 0.5]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial color="#16a34a" roughness={0.8} />
      </mesh>
      <mesh position={[-0.8, 4, -0.8]} castShadow receiveShadow>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial color="#4ade80" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Floor() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[45, 45]} />
        <meshStandardMaterial
          color="#86efac"
          roughness={0.9}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, -3]} receiveShadow>
        <planeGeometry args={[28, 6]} />
        <meshStandardMaterial
          color="#bbf7d0"
          roughness={1}
        />
      </mesh>
    </group>
  );
}

function Backdrop() {
  return (
    <group>
      <mesh position={[0, -2, -18]} receiveShadow>
        <sphereGeometry args={[15, 32, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#4ade80" roughness={1} />
      </mesh>
      <mesh position={[-20, -5, -12]} receiveShadow>
        <sphereGeometry args={[18, 32, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#22c55e" roughness={1} />
      </mesh>
      <mesh position={[20, -3, -15]} receiveShadow>
        <sphereGeometry args={[14, 32, 16, 0, Math.PI]} />
        <meshStandardMaterial color="#16a34a" roughness={1} />
      </mesh>
      
      <Tree position={[-14, 0, -10]} scale={1.2} />
      <Tree position={[-9, 0, -13]} scale={0.9} />
      <Tree position={[12, 0, -11]} scale={1.4} />
      <Tree position={[16, 0, -8]} scale={1.1} />
      <Tree position={[3, 0, -14]} scale={1.3} />
      <Tree position={[-16, 0, 3]} scale={1.1} />
      <Tree position={[18, 0, 6]} scale={1} />
    </group>
  );
}

function Machine({ position, running }) {
  const gearRef1 = useRef();
  const gearRef2 = useRef();
  const pistonRef = useRef();
  const glowRef = useRef();
  const pipeRef = useRef();

  useFrame((state, delta) => {
    if (gearRef1.current) {
      gearRef1.current.rotation.z -= delta * (running ? 3.5 : 0.5);
    }
    if (gearRef2.current) {
      gearRef2.current.rotation.z += delta * (running ? 3.5 : 0.5);
    }
    if (pistonRef.current) {
      const phase = state.clock.elapsedTime * (running ? 6 : 1.5);
      pistonRef.current.position.y = 1.6 + Math.sin(phase) * (running ? 0.3 : 0.05);
    }
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity = running ? 2.5 : 0.4;
      const hue = running ? 0.4 : 0.1; 
      glowRef.current.material.emissive.setHSL(hue, 1, 0.5);
      glowRef.current.material.color.setHSL(hue, 1, 0.5);
    }
    if (pipeRef.current && running) {
       pipeRef.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 10) * 0.2;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.4, 1.5, 0.8, 32]} />
        <meshPhysicalMaterial color="#cbd5e1" metalness={0.8} roughness={0.2} clearcoat={0.5} />
      </mesh>
      <mesh position={[0, 1.4, 0]} castShadow>
        <boxGeometry args={[1.8, 1.2, 1.4]} />
        <meshPhysicalMaterial color="#f1f5f9" metalness={0.6} roughness={0.3} clearcoat={1.0} />
      </mesh>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[0.7, 0.7, 0.6, 32]} />
        <meshPhysicalMaterial color="#38bdf8" transmission={0.9} opacity={1} roughness={0.1} ior={1.5} thickness={0.5} />
      </mesh>
      <mesh ref={glowRef} position={[0, 2.2, 0]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial color="#4ade80" emissive="#4ade80" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh ref={gearRef1} position={[0.95, 1.4, 0.75]} rotation={[0, 0, 0]} castShadow>
        <torusKnotGeometry args={[0.2, 0.08, 64, 8]} />
        <meshPhysicalMaterial color="#fbbf24" metalness={1} roughness={0.1} />
      </mesh>
      <mesh ref={gearRef2} position={[0.95, 1.8, 0.75]} rotation={[0, 0, 0]} castShadow>
        <torusKnotGeometry args={[0.15, 0.06, 64, 8]} />
        <meshPhysicalMaterial color="#fbbf24" metalness={1} roughness={0.1} />
      </mesh>
      <mesh ref={pistonRef} position={[-0.6, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.8, 16]} />
        <meshPhysicalMaterial color="#f87171" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-0.6, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.6, 16]} />
        <meshPhysicalMaterial color="#64748b" metalness={0.8} roughness={0.5} />
      </mesh>
      <mesh ref={pipeRef} position={[0, 1.4, -0.75]} rotation={[Math.PI/2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.8, 16]} />
        <meshPhysicalMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={0.2} metalness={0.9} roughness={0.1} />
      </mesh>
      <Html position={[0, 3.2, 0]} center transform>
        <div className={`scene-label machine ${running ? "active" : ""}`} style={{background: 'rgba(255,255,255,0.9)', color: '#064e3b', borderColor: '#4ade80'}}>
          Machine core
        </div>
      </Html>
    </group>
  );
}

function Worker({ position, index, running }) {
  const ref = useRef();
  const leftArm = useRef();
  const rightArm = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    const elapsed = state.clock.elapsedTime;
    ref.current.position.y =
      position[1] + Math.sin(elapsed * 2.5 + index) * (running ? 0.08 : 0.02);
    ref.current.rotation.y = Math.sin(elapsed * 1.8 + index * 0.7) * (running ? 0.35 : 0.1);
    
    if (leftArm.current && rightArm.current) {
      leftArm.current.rotation.x = Math.sin(elapsed * 5 + index) * (running ? 0.6 : 0.1);
      rightArm.current.rotation.x = Math.cos(elapsed * 5 + index) * (running ? 0.6 : 0.1);
    }
    
    if (running) {
      ref.current.position.x = position[0] + Math.sin(elapsed * 3.2 + index) * 0.12;
      ref.current.position.z = position[2] + Math.cos(elapsed * 2.7 + index) * 0.08;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh position={[0, 0.75, 0]} castShadow>
        <capsuleGeometry args={[0.2, 0.45, 4, 16]} />
        <meshStandardMaterial
          color={index % 2 === 0 ? "#3b82f6" : "#10b981"}
          roughness={0.7}
        />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.4} />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 16]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.5} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.22, 16, 16, 0, Math.PI*2, 0, Math.PI/2]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.5} />
      </mesh>
      
      <mesh position={[-0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.06, 0.5, 8]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.8} />
      </mesh>
      <mesh position={[0.1, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.06, 0.5, 8]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.8} />
      </mesh>
      
      <group position={[-0.25, 0.95, 0]} ref={leftArm}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.35, 4, 8]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#3b82f6" : "#10b981"} />
        </mesh>
      </group>
      <group position={[0.25, 0.95, 0]} ref={rightArm}>
        <mesh position={[0, -0.2, 0]} castShadow>
          <capsuleGeometry args={[0.06, 0.35, 4, 8]} />
          <meshStandardMaterial color={index % 2 === 0 ? "#3b82f6" : "#10b981"} />
        </mesh>
      </group>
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
          color="#d1fae5"
          metalness={0.18}
          roughness={0.72}
        />
      </mesh>
      {[-6, -3, 0, 3, 6].map((x) => (
        <mesh key={x} position={[x, 0.04, 0]} castShadow>
          <boxGeometry args={[0.2, 0.34, 1.4]} />
          <meshPhysicalMaterial
            color="#cbd5e1"
            metalness={0.8}
            roughness={0.2}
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
          <meshPhysicalMaterial
            color="#94a3b8"
            metalness={0.9}
            roughness={0.1}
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
        <div className={`scene-label belt ${running ? "active" : ""}`} style={{background: 'rgba(255,255,255,0.9)', color: '#064e3b', borderColor: '#4ade80'}}>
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
        color={index % 2 === 0 ? "#f97316" : "#f59e0b"}
        metalness={0.1}
        roughness={0.2}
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
        <meshStandardMaterial color="#bbf7d0" transparent opacity={0.65} />
      </mesh>
      <mesh position={[10.6, 1.65, -7.8]} castShadow>
        <boxGeometry args={[1.5, 0.55, 0.08]} />
        <meshPhysicalMaterial
          color="#f8fafc"
          metalness={0.5}
          emissive="#fbbf24"
          emissiveIntensity={0.2}
        />
      </mesh>
      {crates.map((position, index) => (
        <mesh key={index} position={position} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#f97316" : "#f59e0b"}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>
      ))}
      <Html position={[10.4, 2.3, -7.4]} center transform>
        <div className={`scene-label warehouse ${running ? "active" : ""}`} style={{background: 'rgba(255,255,255,0.9)', color: '#064e3b', borderColor: '#4ade80'}}>
          Warehouse
        </div>
      </Html>
    </group>
  );
}

function StatusBanner({ level, economy }) {
  return (
    <Html position={[0, 5.1, -1.5]} center transform>
      <div className="scene-banner glass-panel" style={{color: '#064e3b'}}>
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
        background: "linear-gradient(180deg, #bae6fd 0%, #e0f2fe 100%)",
      }}
    >
      <color attach="background" args={["#e0f2fe"]} />
      <fog attach="fog" args={["#e0f2fe", 22, 54]} />

      <ambientLight intensity={0.4} color="#f8fafc" />
      <hemisphereLight
        skyColor="#f0f9ff"
        groundColor="#bbf7d0"
        intensity={0.8}
      />
      <directionalLight
        position={[14, 20, 10]}
        intensity={2.0}
        color="#fdfa72"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      <Environment preset="forest" />
      <Sparkles
        count={60}
        scale={[24, 8, 24]}
        size={2}
        speed={0.2}
        color="#fef08a"
        opacity={0.3}
      />
      <ContactShadows
        position={[0, 0.02, 0]}
        opacity={0.35}
        width={30}
        height={30}
        blur={2.0}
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
        <div className="scene-label worker-zone" style={{color: '#064e3b', textShadow: '0 1px 2px rgba(255,255,255,0.8)'}}>Workers</div>
      </Html>

      <Html position={[0, 2.9, -6.2]} center transform>
        <div className="scene-label machine-zone" style={{color: '#064e3b', textShadow: '0 1px 2px rgba(255,255,255,0.8)'}}>Machine zone</div>
      </Html>

      <OrbitControls
        enablePan={false}
        minPolarAngle={0.2}
        maxPolarAngle={1.3}
        minDistance={8}
        maxDistance={28}
        target={[0, 2.1, -1.5]}
      />
    </Canvas>
  );
}
