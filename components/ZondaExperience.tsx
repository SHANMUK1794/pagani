"use client";
import React from "react";
import { MotionValue, motion, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface ZondaExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export const ZondaExperience: React.FC<ZondaExperienceProps> = ({ scrollYProgress }) => {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.25, 0.33], [0, 0, -50]);

    // Phase 2: Design (33% - 66%)
    const designOpacity = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [50, 0, 0, -50]);

    // Phase 3: Engine (66% - 100%)
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.75, 1], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 0.75, 1], [50, 0, 0]);

    return (
        <div className="absolute inset-0 pointer-events-none z-10 font-rajdhani text-white uppercase tracking-widest">

            {/* 1. Hero */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute bottom-24 left-12 md:left-24 flex flex-col items-start"
            >
                <h1 className="font-orbitron leading-none text-5xl md:text-8xl font-bold mb-6 drop-shadow-2xl">
                    {carData.hero.title}
                </h1>
                <p className="text-2xl md:text-3xl text-pagani-gold mb-8 font-light tracking-[0.3em] drop-shadow-md">
                    {carData.hero.price}
                </p>
                <button className="border border-white/30 backdrop-blur-md px-10 py-4 text-sm hover:border-pagani-gold hover:text-pagani-gold hover:bg-white/5 transition-all duration-300 pointer-events-auto shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]">
                    {carData.hero.cta}
                </button>
            </motion.div>

            {/* 2. Design */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute top-1/2 left-12 md:left-24 -translate-y-1/2 max-w-lg"
            >
                <h2 className="font-orbitron text-5xl md:text-6xl font-semibold mb-6 text-pagani-gold drop-shadow-lg">
                    {carData.design.title}
                </h2>
                <div className="border-l-[3px] border-pagani-gold pl-8 py-4 bg-gradient-to-r from-pagani-black/50 to-transparent backdrop-blur-sm">
                    <p className="text-2xl md:text-4xl leading-relaxed text-white/90 font-light tracking-[0.2em] shadow-sm">
                        {carData.design.text}
                    </p>
                </div>
            </motion.div>

            {/* 3. Engine */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute top-1/2 right-12 md:right-24 -translate-y-1/2 max-w-lg text-right flex flex-col items-end"
            >
                <h2 className="font-orbitron text-5xl md:text-6xl font-semibold mb-6 text-pagani-gold drop-shadow-lg">
                    {carData.engine.title}
                </h2>
                <div className="border-r-[3px] border-pagani-gold pr-8 py-4 bg-gradient-to-l from-pagani-black/50 to-transparent backdrop-blur-sm text-right">
                    <p className="text-3xl md:text-5xl font-light text-white tracking-[0.2em]">
                        {carData.engine.specs}
                    </p>
                </div>
            </motion.div>

        </div>
    );
};
