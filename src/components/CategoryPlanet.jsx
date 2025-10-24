 import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, Sphere, MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import "../styles/home.css";

export default function CategoryPlanet({ color = "#61dafb", label = "Category", onClick }) {
  return (
    <div className="planet-wrapper" onClick={onClick} role="button">
      <div className="planet-canvas">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 3] }}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[2, 2, 5]} />
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
              <Sphere args={[0.9, 64, 64]}>
                <MeshDistortMaterial color={color} distort={0.35} speed={2} />
              </Sphere>
            </Float>
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </Suspense>
      </div>

      <div className="planet-label">{label}</div>
    </div>
  );
}
