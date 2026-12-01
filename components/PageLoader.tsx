"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const PageLoader = ({ onComplete }: { onComplete: () => void }) => {
    const [progress, setProgress] = useState(0);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        // Simulate asset loading & WebGL context preparation
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsLoaded(true), 500); // Wait a moment at 100%
                    return 100;
                }
                return prev + Math.floor(Math.random() * 15) + 5;
            });
        }, 200);

        return () => clearInterval(interval);
    }, []);

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {!isLoaded && (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        y: "-100%",
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
                    }}
                    className="fixed inset-0 z-[100] bg-pagani-black flex flex-col items-center justify-center p-8 overflow-hidden"
                >
                    {/* Subtle background pulse */}
                    <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.1)_0%,transparent_50%)] pointer-events-none"
                    />

                    <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="font-orbitron text-4xl md:text-5xl font-black tracking-[0.3em] text-white mb-16 select-none"
                        >
                            PAGANI
                        </motion.div>

                        <div className="w-full h-[2px] bg-white/10 relative overflow-hidden mb-8">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-pagani-gold"
                                initial={{ width: "0%" }}
                                animate={{ width: `${progress}%` }}
                                transition={{ ease: "easeOut", duration: 0.2 }}
                            />
                        </div>

                        <div className="flex justify-between w-full text-xs font-rajdhani uppercase tracking-widest text-white/50">
                            <motion.span
                                animate={{ opacity: progress === 100 ? [1, 0.5, 1] : 1 }}
                                transition={{ repeat: progress === 100 ? Infinity : 0, duration: 1 }}
                            >
                                {progress === 100 ? "System Ready" : "Initializing Telemetry"}
                            </motion.span>
                            <span>{Math.min(progress, 100)}%</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
