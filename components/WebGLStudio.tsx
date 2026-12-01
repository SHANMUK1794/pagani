"use client";
import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
    Environment,
    ContactShadows,
    OrbitControls,
    PerspectiveCamera,
    Float
} from "@react-three/drei";
import { CarPlaceholderModel } from "./CarPlaceholderModel";

interface EnvironmentPreset {
    name: string;
    preset: "studio" | "city" | "night" | "apartment";
    intensity: number;
}

export const WebGLStudio = ({
    paintColor,
    wheelColor,
    lighting
}: {
    paintColor: string,
    wheelColor: string,
    lighting: "studio" | "track" | "night"
}) => {

    // Map our UI lighting modes to Drei environment presets
    const getEnvPreset = (): EnvironmentPreset => {
        switch (lighting) {
            case "track": return { name: "Track", preset: "city", intensity: 1.5 };
            case "night": return { name: "Night", preset: "night", intensity: 0.5 };
            case "studio":
            default: return { name: "Studio", preset: "studio", intensity: 1 };
        }
    };

    const env = getEnvPreset();

    return (
        <div className="w-full h-full relative">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[5, 2, 6]} fov={35} />

                <color attach="background" args={lighting === "night" ? ["#020202"] : ["#0a0a0a"]} />

                <Suspense fallback={null}>
                    <Environment preset={env.preset} environmentIntensity={env.intensity} />

                    {/* Spotlight for dramatic effect */}
                    <spotLight
                        position={[0, 10, 0]}
                        angle={0.4}
                        penumbra={1}
                        intensity={lighting === "night" ? 0.2 : 2}
                        castShadow
                    />

                    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.2}>
                        <CarPlaceholderModel
                            paintColor={paintColor}
                            wheelColor={wheelColor}
                            isWireframe={false}
                        />
                    </Float>

                    {/* High quality contact shadow */}
                    <ContactShadows
                        resolution={1024}
                        scale={10}
                        blur={2}
                        opacity={0.8}
                        far={10}
                        color="#000000"
                    />
                </Suspense>

                <OrbitControls
                    enablePan={false}
                    enableZoom={true}
                    minDistance={3}
                    maxDistance={10}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 2.1}
                    autoRotate={false}
                />
            </Canvas>

            {/* UI Overlay for WebGL Data */}
            <div className="absolute top-4 left-4 flex gap-2 pointer-events-none">
                <span className="bg-pagani-black/50 border border-white/10 px-3 py-1 text-[10px] font-orbitron tracking-widest uppercase text-white backdrop-blur-md">
                    WebGL 2.0
                </span>
                <span className="bg-pagani-black/50 border border-white/10 px-3 py-1 text-[10px] font-orbitron tracking-widest uppercase text-pagani-gold backdrop-blur-md">
                    ENV: {env.name}
                </span>
            </div>
        </div>
    );
};
