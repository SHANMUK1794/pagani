"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import clsx from "clsx";

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-8 py-6 flex items-center justify-between",
                scrolled ? "bg-pagani-black/80 backdrop-blur-md border-b border-white/10" : "bg-transparent"
            )}
        >
            <Link href="/" className="font-orbitron text-2xl font-bold tracking-widest text-white uppercase">
                PAGANI<span className="text-pagani-gold">.</span>
            </Link>

            <button className="font-rajdhani uppercase tracking-[0.2em] px-8 py-3 border border-white/20 hover:border-pagani-gold hover:text-pagani-gold hover:bg-white/5 transition-colors duration-300 text-sm font-semibold text-white">
                Inquire
            </button>
        </nav>
    );
};
