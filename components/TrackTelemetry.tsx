"use client";
import React from "react";
import { useScroll, motion, useTransform } from "framer-motion";

export const TrackTelemetry = () => {
    const { scrollYProgress } = useScroll();

    // Map scroll progress to fake telemetry data
    const speed = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 210, 350, 0]);
    const power = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0, 500, 750, 0]);
    const gForceX = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0, 1.2, -0.8, 1.5, 0]);
    const gForceY = useTransform(scrollYProgress, [0, 0.3, 0.6, 0.9, 1], [0, 0.5, 1.1, -0.4, 0]);

    return (
        <div className="fixed bottom-10 right-10 z-[40] pointer-events-none hidden lg:flex flex-col gap-6 font-orbitron mix-blend-difference">

            {/* G-Force Meter */}
            <div className="flex items-center gap-4">
                <div className="flex flex-col items-end text-white/50 text-[10px] tracking-widest uppercase">
                    <span>Lat G</span>
                    <motion.span className="text-white text-sm">
                        {useTransform(gForceX, (v) => v.toFixed(2))}
                    </motion.span>
                </div>
                <div className="w-16 h-16 rounded-full border border-white/20 relative flex items-center justify-center">
                    <div className="w-1 h-1 bg-white rounded-full absolute"></div>
                    <motion.div
                        className="w-2 h-2 bg-pagani-gold rounded-full absolute shadow-[0_0_10px_#D4AF37]"
                        style={{
                            x: useTransform(gForceX, [-2, 2], [-20, 20]),
                            y: useTransform(gForceY, [-2, 2], [-20, 20])
                        }}
                    />
                </div>
                <div className="flex flex-col items-start text-white/50 text-[10px] tracking-widest uppercase">
                    <span>Long G</span>
                    <motion.span className="text-white text-sm">
                        {useTransform(gForceY, (v) => v.toFixed(2))}
                    </motion.span>
                </div>
            </div>

            <div className="flex gap-8 items-end justify-end">
                {/* RPM / Power */}
                <div className="flex flex-col items-end">
                    <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-1">Power Output</span>
                    <div className="flex items-baseline gap-1">
                        <motion.span className="text-2xl text-white font-medium">
                            {useTransform(power, (v) => Math.round(v))}
                        </motion.span>
                        <span className="text-pagani-gold text-xs">HP</span>
                    </div>
                    {/* Power Bar */}
                    <div className="w-24 h-1 bg-white/10 mt-2 overflow-hidden flex justify-end">
                        <motion.div
                            className="h-full bg-pagani-gold"
                            style={{ width: useTransform(power, [0, 750], ["0%", "100%"]) }}
                        />
                    </div>
                </div>

                {/* Speedometer */}
                <div className="flex flex-col items-end">
                    <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase mb-1">Velocity</span>
                    <div className="flex items-baseline gap-1">
                        <motion.span className="text-4xl text-white font-bold drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                            {useTransform(speed, (v) => Math.round(v))}
                        </motion.span>
                        <span className="text-pagani-gold text-sm tracking-widest">KM/H</span>
                    </div>
                </div>
            </div>

        </div>
    );
};
