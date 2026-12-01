"use client";
import React, { useRef } from "react";
import { useInView, useMotionValue, useSpring, motion } from "framer-motion";

const AnimatedNumber = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const motionValue = useMotionValue(0);
    const springValue = useSpring(motionValue, {
        damping: 50,
        stiffness: 100,
        restDelta: 0.1,
    });

    React.useEffect(() => {
        if (isInView) {
            motionValue.set(value);
        }
    }, [isInView, value, motionValue]);

    React.useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                // Handle floating point specific formatting if needed
                const formatted = Number.isInteger(value)
                    ? Math.round(latest).toString()
                    : latest.toFixed(1);
                ref.current.textContent = `${formatted}${suffix}`;
            }
        });
    }, [springValue, value, suffix]);

    return <span ref={ref} className="font-orbitron tabular-nums">0{suffix}</span>;
};

export const AnimatedStats = () => {
    return (
        <section className="bg-pagani-black py-32 relative overflow-hidden">
            {/* Background carbon texture */}
            <div className="absolute inset-0 bg-carbon opacity-50 mix-blend-overlay"></div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                >
                    <div className="inline-flex items-center gap-4 mb-6 text-pagani-gold">
                        <span className="w-12 h-px bg-pagani-gold"></span>
                        <span className="font-rajdhani uppercase tracking-[0.3em] font-bold text-sm">Track Telemetry</span>
                        <span className="w-12 h-px bg-pagani-gold"></span>
                    </div>
                    <h2 className="font-orbitron font-black text-5xl md:text-7xl uppercase text-white tracking-widest drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                        Apex Performance
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { label: "Horsepower", value: 750, suffix: " HP", note: "Mercedes-AMG V12" },
                        { label: "Top Speed", value: 350, suffix: " km/h", note: "Track limits" },
                        { label: "0-100 km/h", value: 2.7, suffix: "s", note: "Launch control" },
                        { label: "Dry Weight", value: 1070, suffix: " kg", note: "Carbon-Titanium" },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="relative p-8 bg-carbon-gray/50 backdrop-blur-sm border border-white/5 hover:border-pagani-gold/50 transition-colors duration-500 overflow-hidden group interactive"
                        >
                            {/* Telemetry scanning line effect */}
                            <div className="absolute top-0 left-0 w-full h-[2px] bg-pagani-gold opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite]"></div>

                            <h3 className="text-white/40 font-rajdhani tracking-[0.2em] uppercase text-sm mb-6 flex justify-between items-center">
                                {stat.label}
                                <svg className="w-4 h-4 text-pagani-gold/50 group-hover:text-pagani-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </h3>

                            <div className="text-5xl lg:text-6xl text-white font-medium tracking-wider mb-2 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
                                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                            </div>

                            <p className="text-pagani-gold/70 font-rajdhani text-sm tracking-widest uppercase mt-4">
                                {stat.note}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
