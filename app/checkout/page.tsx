"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const [step, setStep] = useState<"form" | "processing" | "success">("form");

    const tax = cartTotal * 0.22;
    const grandTotal = cartTotal + tax;

    const handleCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        setStep("processing");

        // Fake processing delay
        setTimeout(() => {
            setStep("success");
            clearCart();
        }, 3000);
    };

    return (
        <main className="bg-pagani-black min-h-screen pt-32 font-rajdhani relative overflow-hidden flex flex-col justify-between">
            <Navbar />

            <div className="absolute inset-0 bg-[url('/images/zonda-sequence/180.jpg')] bg-cover bg-center opacity-10 pointer-events-none grayscale mix-blend-screen"></div>

            <div className="max-w-screen-md mx-auto px-6 py-20 w-full relative z-10 flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">

                    {/* Checkout Form */}
                    {step === "form" && (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-[#050505] p-8 md:p-12 border border-white/10 shadow-2xl backdrop-blur-md"
                        >
                            <div className="text-center mb-10">
                                <h1 className="font-orbitron text-3xl uppercase text-white tracking-[0.2em] mb-4">Secure Checkout</h1>
                                <p className="text-white/50 tracking-widest text-sm uppercase">Total: <span className="text-pagani-gold font-bold">€{grandTotal.toFixed(2)}</span></p>
                            </div>

                            <form onSubmit={handleCheckout} className="space-y-8">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <label className="text-white/40 uppercase tracking-widest text-xs mb-2">First Name</label>
                                        <input required type="text" className="bg-transparent border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive placeholder-white/20" placeholder="Horacio" />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="text-white/40 uppercase tracking-widest text-xs mb-2">Last Name</label>
                                        <input required type="text" className="bg-transparent border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive placeholder-white/20" placeholder="Pagani" />
                                    </div>
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-white/40 uppercase tracking-widest text-xs mb-2">Email Address</label>
                                    <input required type="email" className="bg-transparent border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive placeholder-white/20" placeholder="h.pagani@example.com" />
                                </div>

                                <div className="flex flex-col">
                                    <label className="text-white/40 uppercase tracking-widest text-xs mb-2">Shipping Address</label>
                                    <input required type="text" className="bg-transparent border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive placeholder-white/20" placeholder="Via dell'Artigianato, 1" />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <label className="text-white/40 uppercase tracking-widest text-xs mb-2">Country</label>
                                        <input required type="text" className="bg-transparent border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive placeholder-white/20" placeholder="Italy" />
                                    </div>
                                    <div className="flex flex-col">
                                        <label className="text-white/40 uppercase tracking-widest text-xs mb-2">Payment Method</label>
                                        <select className="bg-pagani-black border-b border-white/20 text-white px-0 py-2 focus:outline-none focus:border-pagani-gold transition-colors interactive appearance-none">
                                            <option>Credit Card (Black Card)</option>
                                            <option>Apple Pay</option>
                                            <option>Wire Transfer</option>
                                        </select>
                                    </div>
                                </div>

                                <button
                                    disabled={cart.length === 0}
                                    type="submit"
                                    className="w-full bg-pagani-gold text-pagani-black py-4 uppercase tracking-[0.2em] font-bold hover:bg-white transition-all duration-300 mt-8 interactive shadow-[0_0_20px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Confirm Purchase
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {/* Processing Step */}
                    {step === "processing" && (
                        <motion.div
                            key="processing"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-20"
                        >
                            <div className="w-16 h-16 border-4 border-white/10 border-t-pagani-gold rounded-full animate-spin mb-8"></div>
                            <h2 className="font-orbitron uppercase text-white tracking-[0.2em] text-xl animate-pulse">Authenticating</h2>
                        </motion.div>
                    )}

                    {/* Success Step */}
                    {step === "success" && (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center bg-[#050505] p-12 border border-pagani-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.1)] backdrop-blur-md"
                        >
                            <div className="w-20 h-20 rounded-full bg-pagani-gold/10 flex items-center justify-center mx-auto mb-8 border border-pagani-gold">
                                <svg className="w-10 h-10 text-pagani-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            </div>
                            <h1 className="font-orbitron text-2xl md:text-4xl text-white uppercase tracking-[0.2em] mb-4">
                                Your Pagani Experience has Begun.
                            </h1>
                            <p className="text-white/50 font-rajdhani tracking-widest uppercase mb-12">
                                Order confirmation #PGN-{Math.floor(Math.random() * 90000) + 10000} has been sent.
                            </p>

                            <Link href="/" className="inline-block border border-white/30 text-white hover:border-pagani-gold hover:text-pagani-gold px-10 py-4 uppercase tracking-[0.2em] transition-colors duration-300 interactive font-bold text-sm">
                                Return to Showcase
                            </Link>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>

            <div className="py-6 text-center border-t border-white/10 z-10 w-full bg-[#050505]">
                <span className="text-white/30 font-rajdhani uppercase tracking-widest text-xs flex justify-center items-center gap-4">
                    <span>Secure SSL Encryption</span>
                    <span className="w-1 h-1 rounded-full bg-pagani-gold"></span>
                    <span>Auth via Pagani Network</span>
                </span>
            </div>
        </main>
    );
}
