"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WebGLStudio } from "@/components/WebGLStudio";
import { useCart } from "@/context/CartContext";

// Detailed Config Options
const CONFIG_OPTIONS = {
    paint: [
        { id: "carbon-black", name: "Carbon Black", color: "#111111", price: 0 },
        { id: "rosso-pagani", name: "Rosso Pagani", color: "#8a0303", price: 25000 },
        { id: "liquid-gold", name: "Liquid Gold", color: "#D4AF37", price: 85000 },
        { id: "bianco-pearl", name: "Bianco Pearl", color: "#eeeeee", price: 30000 },
    ],
    wheels: [
        { id: "track-silver", name: "Track Silver", type: "Forged Alloy", color: "#888888", price: 0 },
        { id: "carbon-fiber", name: "Carbon Fiber", type: "Composite", color: "#222222", price: 45000 },
        { id: "gold-racing", name: "Gold Racing", type: "Magnesium", color: "#B8860B", price: 55000 },
    ],
};

const AI_RECOMMENDATIONS = [
    {
        id: "rec-track",
        name: "Track Pack",
        desc: "Optimized for the Nürburgring. Carbon wheels and high-contrast paint.",
        config: { paint: CONFIG_OPTIONS.paint[1], wheels: CONFIG_OPTIONS.wheels[1] },
        image: "/images/zonda-sequence/10.jpg"
    },
    {
        id: "rec-luxury",
        name: "Luxury Carbon",
        desc: "The purest expression of Pagani aesthetics. Exposed carbon and gold.",
        config: { paint: CONFIG_OPTIONS.paint[0], wheels: CONFIG_OPTIONS.wheels[2] },
        image: "/images/zonda-sequence/110.jpg"
    }
];

export default function ConfigurePage() {
    const { addToCart } = useCart();
    const [activeTab, setActiveTab] = useState<"paint" | "wheels" | "ai">("paint");
    const [lighting, setLighting] = useState<"studio" | "track" | "night">("studio");

    const [config, setConfig] = useState({
        paint: CONFIG_OPTIONS.paint[0],
        wheels: CONFIG_OPTIONS.wheels[0],
    });

    const basePrice = 2800000; // 2.8M Base
    const calculatedTotal = basePrice + config.paint.price + config.wheels.price;

    const handleCheckoutPass = () => {
        addToCart({
            id: `zonda-custom-${Date.now()}`,
            name: `Zonda R Custom (${config.paint.name})`,
            price: calculatedTotal,
            image: "/images/zonda-sequence/70.jpg",
            description: `Bespoke configuration: ${config.paint.name} exterior with ${config.wheels.name} wheels.`
        });
    };

    return (
        <main className="bg-pagani-black min-h-screen font-rajdhani flex flex-col pt-24">
            <Navbar />

            <div className="flex-1 flex flex-col lg:flex-row w-full max-w-[2500px] mx-auto relative overflow-hidden">

                {/* Central Stage: WebGL Container */}
                <div className="flex-1 relative bg-carbon min-h-[60vh] lg:min-h-0 border-r border-white/10">

                    {/* WebGL Canvas */}
                    <WebGLStudio
                        paintColor={config.paint.color}
                        wheelColor={config.wheels.color}
                        lighting={lighting}
                    />

                    {/* Environment Lighting Controls */}
                    <div className="absolute top-24 left-8 z-20 flex flex-col gap-2">
                        <span className="text-[10px] text-white/50 tracking-widest uppercase font-orbitron mb-2">Lighting Rig</span>
                        {(["studio", "track", "night"] as const).map((mode) => (
                            <button
                                key={mode}
                                onClick={() => setLighting(mode)}
                                className={`text-left px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors interactive border ${lighting === mode
                                    ? "bg-white text-pagani-black border-white"
                                    : "bg-pagani-black/50 text-white/50 border-white/10 hover:border-white/30 backdrop-blur-md"
                                    }`}
                            >
                                {mode}
                            </button>
                        ))}
                    </div>

                    {/* Confimation Badge Overlay */}
                    <div className="absolute bottom-10 left-10 z-20 pointer-events-none">
                        <h2 className="font-orbitron text-white text-4xl uppercase tracking-widest drop-shadow-2xl">
                            Zonda R
                        </h2>
                        <div className="flex items-center gap-4 mt-4">
                            <span className="text-pagani-gold text-2xl font-orbitron tracking-widest">
                                €{calculatedTotal.toLocaleString()}
                            </span>
                            <span className="text-white/50 tracking-[0.3em] font-rajdhani text-xs uppercase bg-black/50 px-3 py-1 border border-white/10 backdrop-blur-md">
                                {config.paint.name} / {config.wheels.name}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Control Panel */}
                <div className="w-full lg:w-[450px] bg-[#050505] z-30 flex flex-col h-full right-0">

                    {/* Tabs */}
                    <div className="flex border-b border-white/10">
                        {["paint", "wheels", "ai"].map((tab) => (
                            <button
                                key={tab}
                                className={`flex-1 py-6 text-xs font-bold uppercase tracking-[0.2em] transition-colors interactive ${activeTab === tab ? "text-pagani-black bg-white" : "text-white/50 hover:text-white"
                                    }`}
                                onClick={() => setActiveTab(tab as any)}
                            >
                                {tab === "ai" ? "Engine AI" : tab}
                            </button>
                        ))}
                    </div>

                    {/* Options Panel */}
                    <div className="p-8 flex-1 overflow-y-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >

                                {activeTab === "paint" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Exterior Color</h4>
                                        {CONFIG_OPTIONS.paint.map((option) => (
                                            <button
                                                key={option.id}
                                                onClick={() => setConfig({ ...config, paint: option })}
                                                className={`w-full flex items-center p-4 border interactive transition-all duration-300 ${config.paint.id === option.id
                                                    ? "border-pagani-gold bg-pagani-gold/10"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-full border border-white/20 shadow-inner mr-6"
                                                    style={{ backgroundColor: option.color }}
                                                />
                                                <div className="flex flex-col items-start flex-1">
                                                    <span className="text-white uppercase tracking-widest text-sm font-bold">{option.name}</span>
                                                    <span className="text-white/40 text-xs tracking-widest">
                                                        {option.price === 0 ? "Included" : `+€${option.price.toLocaleString()}`}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </>
                                )}

                                {activeTab === "wheels" && (
                                    <>
                                        <h4 className="text-white/40 uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron">Wheel Design</h4>
                                        {CONFIG_OPTIONS.wheels.map((option) => (
                                            <button
                                                key={option.id}
                                                onClick={() => setConfig({ ...config, wheels: option })}
                                                className={`w-full flex flex-col items-start p-6 border interactive transition-all duration-300 ${config.wheels.id === option.id
                                                    ? "border-pagani-gold bg-pagani-gold/10"
                                                    : "border-white/10 hover:border-white/30"
                                                    }`}
                                            >
                                                <span className="text-white uppercase tracking-widest text-sm font-bold mb-1">{option.name}</span>
                                                <span className="text-white/50 text-[10px] tracking-[0.2em] uppercase mb-4">{option.type}</span>
                                                <span className="text-pagani-gold text-xs tracking-widest font-orbitron">
                                                    {option.price === 0 ? "Standard" : `+€${option.price.toLocaleString()}`}
                                                </span>
                                            </button>
                                        ))}
                                    </>
                                )}

                                {activeTab === "ai" && (
                                    <div className="space-y-8">
                                        <h4 className="text-pagani-gold uppercase tracking-[0.2em] text-[10px] mb-6 font-orbitron flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-pagani-gold animate-pulse"></span>
                                            Neural Recommendations
                                        </h4>
                                        <p className="text-white/50 text-sm tracking-widest mb-8">
                                            Select a curated specification designed by Pagani engine telemetry analysis.
                                        </p>

                                        {AI_RECOMMENDATIONS.map((rec) => (
                                            <div key={rec.id} className="border border-white/10 bg-[#0a0a0a] overflow-hidden group">
                                                <div className="aspect-video overflow-hidden">
                                                    <img src={rec.image} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700" alt={rec.name} />
                                                </div>
                                                <div className="p-6">
                                                    <h5 className="font-orbitron font-bold uppercase tracking-widest text-white mb-2">{rec.name}</h5>
                                                    <p className="text-white/40 text-xs leading-relaxed mb-6">{rec.desc}</p>
                                                    <button
                                                        onClick={() => setConfig(rec.config)}
                                                        className="w-full border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-black py-3 uppercase tracking-widest text-xs font-bold transition-colors interactive"
                                                    >
                                                        Apply Specification
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Add to Cart Terminal */}
                    <div className="p-8 border-t border-white/10 mt-auto bg-pagani-black z-40 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
                        <button
                            onClick={handleCheckoutPass}
                            className="w-full bg-white text-pagani-black py-5 font-bold uppercase tracking-[0.2em] text-sm hover:bg-pagani-gold transition-colors duration-300 interactive shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                        >
                            Assemble & Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}
