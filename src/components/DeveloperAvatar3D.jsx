import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";

function DeveloperFigure() {
  return (
    <group position={[0, -0.4, 0]}>
      <mesh position={[0, 1.85, 0]}>
        <sphereGeometry args={[0.46, 32, 32]} />
        <meshStandardMaterial color="#f8c9a0" />
      </mesh>

      <mesh position={[0, 2.18, 0.08]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#1e1b4b" />
      </mesh>

      <mesh position={[0, 1.15, 0]} castShadow>
        <capsuleGeometry args={[0.42, 1, 8, 16]} />
        <meshStandardMaterial color="#7c3aed" metalness={0.15} roughness={0.45} />
      </mesh>

      <mesh position={[-0.68, 1.15, 0.12]} rotation={[0, 0, 1.0]}>
        <capsuleGeometry args={[0.14, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f8c9a0" />
      </mesh>
      <mesh position={[0.68, 1.12, 0.24]} rotation={[0.2, 0, -1.18]}>
        <capsuleGeometry args={[0.14, 0.7, 8, 16]} />
        <meshStandardMaterial color="#f8c9a0" />
      </mesh>

      <mesh position={[-0.3, 0.08, 0]} rotation={[0.1, 0, 0.2]}>
        <capsuleGeometry args={[0.16, 0.95, 8, 16]} />
        <meshStandardMaterial color="#312e81" />
      </mesh>
      <mesh position={[0.3, 0.08, 0]} rotation={[-0.15, 0, -0.2]}>
        <capsuleGeometry args={[0.16, 0.95, 8, 16]} />
        <meshStandardMaterial color="#312e81" />
      </mesh>

      <mesh position={[1.15, 1.2, 0.5]} rotation={[-0.15, -0.48, 0.08]} castShadow>
        <boxGeometry args={[1.4, 0.95, 0.08]} />
        <meshStandardMaterial color="#dbeafe" emissive="#60a5fa" emissiveIntensity={0.15} />
      </mesh>
      <mesh position={[1.1, 0.68, 0.22]} rotation={[-0.85, 0, 0]}>
        <boxGeometry args={[1.36, 0.08, 0.92]} />
        <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
      </mesh>

      <mesh position={[0, -0.6, 0]} receiveShadow>
        <cylinderGeometry args={[1.9, 2.2, 0.18, 40]} />
        <meshStandardMaterial color="#111827" metalness={0.1} roughness={0.8} />
      </mesh>
    </group>
  );
}

function DeveloperAvatar3D() {
  return (
    <div className="h-[360px] w-full sm:h-[440px]">
      <Canvas camera={{ position: [0, 1.6, 6], fov: 42 }} shadows dpr={[1, 1.5]}>
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#050816", 7, 12]} />
        <ambientLight intensity={1.7} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={3.2}
          color="#8b5cf6"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-4, 3, 2]} intensity={16} color="#38bdf8" />
        <pointLight position={[3, 1, 4]} intensity={8} color="#a855f7" />

        <Float speed={2.8} rotationIntensity={0.45} floatIntensity={0.75}>
          <DeveloperFigure />
        </Float>

        <mesh position={[0, -1.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[4.4, 64]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
    </div>
  );
}

export default DeveloperAvatar3D;
