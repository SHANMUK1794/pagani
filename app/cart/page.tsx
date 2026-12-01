"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    const tax = cartTotal * 0.22; // 22% VAT for Italy example
    const grandTotal = cartTotal + tax;

    return (
        <main className="bg-pagani-black min-h-screen pt-32 font-rajdhani flex flex-col">
            <Navbar />

            <div className="max-w-screen-xl mx-auto px-6 py-20 flex-1 w-full">
                <h1 className="font-orbitron text-4xl md:text-5xl uppercase text-white tracking-[0.1em] mb-12 border-b border-white/10 pb-8">
                    Your Selection
                </h1>

                {cart.length === 0 ? (
                    <div className="text-center py-32 border border-dashed border-white/20 bg-[#0a0a0a]">
                        <p className="text-white/50 tracking-widest uppercase mb-8">Your cart is currently empty.</p>
                        <Link href="/shop" className="border border-pagani-gold text-pagani-gold hover:bg-pagani-gold hover:text-pagani-black px-8 py-4 uppercase tracking-[0.2em] font-bold transition-all duration-300 interactive shadow-[0_0_15px_rgba(212,175,55,0.2)]">
                            Explore Boutique
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-16">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-8">
                            {cart.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-6 p-6 border border-white/10 bg-[#0a0a0a] group"
                                >
                                    <div className="w-32 h-32 bg-carbon flex-shrink-0 border border-white/5">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                                    </div>

                                    <div className="flex-1 flex flex-col justify-center">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-orbitron text-white text-lg tracking-widest uppercase">{item.name}</h3>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-white/40 hover:text-pagani-gold transition-colors interactive"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                            </button>
                                        </div>

                                        <span className="text-pagani-gold font-orbitron tracking-widest mb-6 block">€{item.price}</span>

                                        <div className="flex items-center gap-4">
                                            <div className="flex items-center border border-white/20">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="px-3 py-1 text-white/60 hover:text-white interactive"
                                                >-</button>
                                                <span className="px-4 text-white text-sm">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="px-3 py-1 text-white/60 hover:text-white interactive"
                                                >+</button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Cart Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-[#050505] border border-white/10 p-8 sticky top-40">
                                <h3 className="font-orbitron text-white text-xl tracking-widest uppercase mb-8 border-b border-white/10 pb-4">Order Summary</h3>

                                <div className="space-y-4 mb-8 text-sm uppercase tracking-widest">
                                    <div className="flex justify-between text-white/60">
                                        <span>Subtotal</span>
                                        <span>€{cartTotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-white/60">
                                        <span>Tax (VAT 22%)</span>
                                        <span>€{tax.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-white/60">
                                        <span>Shipping</span>
                                        <span>Complimentary</span>
                                    </div>
                                    <div className="flex justify-between text-white font-bold text-lg pt-4 border-t border-white/10 mt-4">
                                        <span>Total</span>
                                        <span className="text-pagani-gold">€{grandTotal.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <Link href="/checkout" className="block w-full text-center bg-pagani-gold text-pagani-black py-4 uppercase tracking-[0.2em] font-bold hover:bg-white transition-colors duration-300 interactive shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                                        Proceed to Checkout
                                    </Link>
                                    <Link href="/shop" className="block w-full text-center border border-white/20 text-white hover:border-white py-4 uppercase tracking-[0.2em] text-xs transition-colors duration-300 interactive">
                                        Continue Shopping
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <Footer />
        </main>
    );
}
