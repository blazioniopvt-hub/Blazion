"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Float, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import { animate, stagger } from "animejs";

function Model() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/brain.glb");
  
  // Apply a glowing/holographic material to all meshes in the model
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          // Create a cinematic holographic material
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color("#ff5722"), // Dynamic orange/red to fit Amber Kinetic style
            emissive: new THREE.Color("#ff3d00"),
            emissiveIntensity: 0.5,
            wireframe: true,
            transparent: true,
            opacity: 0, // Start invisible for Anime.js entrance
            side: THREE.DoubleSide,
          });
        }
      });
      
      // Animate material opacity and scale on mount using Anime.js
      if (groupRef.current) {
        // Model scale entrance animation
        groupRef.current.scale.set(0.1, 0.1, 0.1);
        animate(groupRef.current.scale, {
          x: 1,
          y: 1,
          z: 1,
          duration: 2000,
          ease: "outElastic(1, .5)",
        });

        // Rotate in animation
        animate(groupRef.current.rotation, {
          y: Math.PI * 2, // Spin once on entrance
          duration: 3000,
          ease: "outExpo",
        });

        // Opacity fade in for all meshes
        const meshes: THREE.Mesh[] = [];
        scene.traverse((c) => {
          if ((c as THREE.Mesh).isMesh) meshes.push(c as THREE.Mesh);
        });

        animate(meshes.map((m) => m.material), {
          opacity: 0.8,
          duration: 1500,
          ease: "inOutQuad",
          delay: stagger(50),
        });
      }
    }
  }, [scene]);

  // Gentle continuous rotation
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  // Adjust model position and scale to fit the view nicely
  return (
    <group ref={groupRef} position={[0, -1, 0]} scale={1}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <primitive object={scene} />
      </Float>
    </group>
  );
}

// Preload the model to avoid a pop-in effect
useGLTF.preload("/models/brain.glb");

export function BrainModel() {
  return (
    <div className="w-full h-full relative z-10">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]}>
        {/* Cinematic lighting setup */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#ff8a65" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4527a0" />
        
        {/* Interactive controls allowing the user to gently spin it */}
        <PresentationControls
          global
          config={{ mass: 2, tension: 500 }}
          snap={{ mass: 4, tension: 1500 }}
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 2]}
        >
          <Model />
        </PresentationControls>
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
