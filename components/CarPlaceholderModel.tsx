"use client";
import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// We don't have a real GLTF Zonda model, so we create an abstract
// high-end WebGL representation of a hypercar body to prove the configurator logic.
export const CarPlaceholderModel = ({
    paintColor,
    wheelColor,
    isWireframe
}: {
    paintColor: string,
    wheelColor: string,
    isWireframe: boolean
}) => {
    const groupRef = useRef<THREE.Group>(null);
    const wheelsRef = useRef<THREE.Group>(null);

    // Carbon Fiber-ish material for details
    const carbonMaterial = useMemo(() => new THREE.MeshStandardMaterial({
        color: "#111111",
        roughness: 0.8,
        metalness: 0.5,
    }), []);

    // Dynamic Paint Material
    const paintMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
        color: paintColor,
        metalness: 0.6,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        wireframe: isWireframe
    }), [paintColor, isWireframe]);

    // Dynamic Wheel Material
    const alloyMaterial = useMemo(() => new THREE.MeshStandardMaterial({
        color: wheelColor,
        metalness: 0.8,
        roughness: 0.2,
    }), [wheelColor]);

    // Very subtle floating animation
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
        }
    });

    return (
        <group ref={groupRef} position={[0, -0.5, 0]}>
            {/* Abstract Main Body */}
            <mesh material={paintMaterial} position={[0, 0.5, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.8, 0.4, 4]} />
            </mesh>

            {/* Abstract Cabin Canopy (Glass) */}
            <mesh position={[0, 0.8, -0.2]} castShadow>
                <boxGeometry args={[1.2, 0.3, 1.5]} />
                <meshPhysicalMaterial
                    color="#000000"
                    transmission={0.9}
                    opacity={1}
                    metalness={0.9}
                    roughness={0}
                    ior={1.5}
                    thickness={0.5}
                />
            </mesh>

            {/* Abstract Rear Wing (Carbon) */}
            <mesh material={carbonMaterial} position={[0, 0.9, 1.8]} castShadow>
                <boxGeometry args={[1.6, 0.05, 0.4]} />
            </mesh>
            <mesh material={carbonMaterial} position={[-0.6, 0.7, 1.8]} castShadow>
                <boxGeometry args={[0.05, 0.4, 0.3]} />
            </mesh>
            <mesh material={carbonMaterial} position={[0.6, 0.7, 1.8]} castShadow>
                <boxGeometry args={[0.05, 0.4, 0.3]} />
            </mesh>

            {/* Wheels */}
            <group ref={wheelsRef}>
                {[
                    [-1, 0.2, -1.2], // Front Left
                    [1, 0.2, -1.2],  // Front Right
                    [-1, 0.2, 1.4],  // Rear Left
                    [1, 0.2, 1.4]    // Rear Right
                ].map((pos, i) => (
                    <group key={i} position={pos as [number, number, number]}>
                        {/* Tire */}
                        <mesh material={carbonMaterial} rotation={[0, 0, Math.PI / 2]} castShadow>
                            <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
                        </mesh>
                        {/* Rim */}
                        <mesh material={alloyMaterial} rotation={[0, 0, Math.PI / 2]} position={[(pos[0] < 0 ? 0.11 : -0.11), 0, 0]}>
                            <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
                        </mesh>
                    </group>
                ))}
            </group>
        </group>
    );
};
