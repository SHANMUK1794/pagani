"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// We'll reuse the sequence frames for the gallery to ensure we have assets
const GALLERY_IMAGES = [
    { id: 1, src: "/images/zonda-sequence/10.jpg", category: "Exterior" },
    { id: 2, src: "/images/zonda-sequence/45.jpg", category: "Exterior" },
    { id: 3, src: "/images/zonda-sequence/90.jpg", category: "Track" },
    { id: 4, src: "/images/zonda-sequence/120.jpg", category: "Details" },
    { id: 5, src: "/images/zonda-sequence/180.jpg", category: "Track" },
    { id: 6, src: "/images/zonda-sequence/210.jpg", category: "Exterior" },
];

export default function GalleryPage() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <main className="bg-pagani-black min-h-screen pt-32">
            <Navbar />

            <div className="max-w-screen-2xl mx-auto px-6 py-20">
                <h1 className="font-orbitron text-5xl md:text-7xl uppercase text-white tracking-[0.1em] mb-16 text-center">
                    Cinematic Gallery
                </h1>

                {/* CSS Masonry Grid */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {GALLERY_IMAGES.map((img, i) => (
                        <motion.div
                            key={img.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="relative group overflow-hidden break-inside-avoid border border-white/10"
                            onClick={() => setSelectedImage(img.src)}
                        >
                            <div className="absolute inset-0 bg-pagani-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                            {/* Note: In a real app we'd use next/image here */}
                            <img
                                src={img.src}
                                alt={`${img.category} view`}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                loading="lazy"
                            />
                            <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                <span className="bg-pagani-black/80 backdrop-blur-md text-pagani-gold border border-pagani-gold/30 px-4 py-1 font-rajdhani uppercase tracking-widest text-xs">
                                    {img.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-pagani-black/95 backdrop-blur-xl p-4 md:p-12"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-8 right-8 text-white hover:text-pagani-gold transition-colors interactive font-rajdhani uppercase tracking-widest z-50 p-4"
                            onClick={() => setSelectedImage(null)}
                        >
                            Close
                        </button>
                        <motion.img
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            src={selectedImage}
                            className="max-w-full max-h-full object-contain shadow-2xl shadow-pagani-gold/10 border border-white/10"
                            alt="Gallery Lightbox"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </main>
    );
}
