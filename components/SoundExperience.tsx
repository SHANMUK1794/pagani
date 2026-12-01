"use client";
import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export const SoundExperience = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // We realistically need an audio file, but we'll create a synthetic oscillator 
    // or just visual feedback if no audio file is present to demonstrate the UX.
    const handleToggle = () => {
        setIsPlaying(!isPlaying);
        // In a real app, we'd play audioRef.current.play()
        if (!isPlaying) {
            console.log("Playing V12 Engine Sound...");
        } else {
            console.log("Stopping engine...");
        }
    };

    return (
        <section className="bg-[#0a0a0a] py-40 relative flex items-center justify-center overflow-hidden border-y border-white/5">
            {/* Visualizer Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                {Array.from({ length: 40 }).map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-1 bg-pagani-gold mx-1 rounded-full"
                        initial={{ height: 10 }}
                        animate={{
                            height: isPlaying ? [10, Math.random() * 200 + 50, 10] : 10,
                            opacity: isPlaying ? [0.3, 1, 0.3] : 0.3
                        }}
                        transition={{
                            duration: isPlaying ? 0.2 + Math.random() * 0.2 : 0.5,
                            repeat: isPlaying ? Infinity : 0,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center">
                <h2 className="font-orbitron text-3xl md:text-5xl font-bold uppercase tracking-[0.2em] text-white mb-2">
                    The Symphony
                </h2>
                <p className="font-rajdhani tracking-[0.3em] uppercase text-pagani-gold text-sm mb-16">
                    Mercedes-AMG V12 Engine
                </p>

                <button
                    onClick={handleToggle}
                    className="relative group interactive flex items-center justify-center w-32 h-32 rounded-full border border-pagani-gold/30 hover:border-pagani-gold transition-colors duration-500"
                >
                    {/* Pulsing ring when playing */}
                    {isPlaying && (
                        <span className="absolute inset-0 rounded-full border border-pagani-gold animate-ping opacity-50"></span>
                    )}

                    <div className="w-24 h-24 rounded-full bg-pagani-gold/10 group-hover:bg-pagani-gold/20 flex items-center justify-center backdrop-blur-sm transition-colors duration-500">
                        {isPlaying ? (
                            <svg className="w-8 h-8 text-pagani-gold" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                            </svg>
                        ) : (
                            <svg className="w-8 h-8 text-pagani-gold translate-x-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                            </svg>
                        )}
                    </div>
                </button>
                <span className="mt-8 font-rajdhani tracking-[0.2em] uppercase text-white/50 text-xs">
                    {isPlaying ? "Engine Running" : "Ignite the V12"}
                </span>
            </div>
        </section>
    );
};
