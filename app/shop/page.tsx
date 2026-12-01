"use client";
import React from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";

const SHOP_ITEMS = [
    {
        id: "zonda-model",
        name: "Zonda R Scale Model",
        price: 950,
        image: "/images/zonda-sequence/100.jpg",
        description: "Exquisite 1:8 scale replica handcrafted in Italy.",
    },
    {
        id: "carbon-jacket",
        name: "Pagani Carbon Jacket",
        price: 450,
        image: "/images/zonda-sequence/150.jpg",
        description: "Premium technical jacket with infused carbon threading.",
    },
    {
        id: "track-gloves",
        name: "Zonda Track Gloves",
        price: 280,
        image: "/images/zonda-sequence/200.jpg",
        description: "Nomex lined professional racing gloves.",
    },
    {
        id: "racing-helmet",
        name: "Pagani Racing Helmet",
        price: 1200,
        image: "/images/zonda-sequence/230.jpg",
        description: "Carbon fiber FIA-certified track helmet.",
    },
];

export default function ShopPage() {
    const { addToCart } = useCart();

    return (
        <main className="bg-pagani-black min-h-screen pt-32 font-rajdhani">
            <Navbar />

            <div className="max-w-screen-2xl mx-auto px-6 py-20">
                <div className="text-center mb-20">
                    <h1 className="font-orbitron text-5xl md:text-7xl uppercase text-white tracking-[0.1em] mb-6">
                        Boutique
                    </h1>
                    <p className="text-white/50 tracking-[0.3em] uppercase text-sm">Official Merchandise & Accessories</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SHOP_ITEMS.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="bg-[#0a0a0a] border border-white/5 group overflow-hidden flex flex-col interactive"
                        >
                            {/* Image Container - Using sequence frames as placeholders */}
                            <div className="aspect-square relative overflow-hidden bg-carbon mix-blend-screen p-8">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
                                />

                                {/* Quick View Overlay */}
                                <div className="absolute inset-0 bg-pagani-black/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <button
                                        onClick={() => addToCart(item)}
                                        className="border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-pagani-black px-6 py-3 uppercase tracking-widest text-xs font-bold transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="p-6 flex flex-col flex-1 border-t border-white/5">
                                <h3 className="font-orbitron text-white text-lg tracking-widest uppercase mb-2">{item.name}</h3>
                                <p className="text-white/40 text-sm mb-6 flex-1">{item.description}</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-pagani-gold font-orbitron tracking-widest">€{item.price}</span>
                                    <button
                                        onClick={() => addToCart(item)}
                                        className="text-white/60 hover:text-white uppercase tracking-widest text-xs flex items-center gap-2 transition-colors"
                                    >
                                        Quick Add
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
