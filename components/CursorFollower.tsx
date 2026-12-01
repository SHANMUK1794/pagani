"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const CursorFollower = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [cursorState, setCursorState] = useState<"default" | "hover" | "drag" | "view">("default");

    useEffect(() => {
        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            // Check for specific data-cursor attributes first
            const cursorAttr = target.getAttribute("data-cursor") || target.closest("[data-cursor]")?.getAttribute("data-cursor");

            if (cursorAttr === "drag") setCursorState("drag");
            else if (cursorAttr === "view") setCursorState("view");
            else if (
                target.tagName.toLowerCase() === "button" ||
                target.tagName.toLowerCase() === "a" ||
                target.closest("button") ||
                target.closest("a") ||
                target.classList.contains("interactive")
            ) {
                setCursorState("hover");
            } else {
                setCursorState("default");
            }
        };

        window.addEventListener("mousemove", updateMousePosition);
        window.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("mousemove", updateMousePosition);
            window.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    // Determine styles based on state
    const variants = {
        default: {
            outer: { scale: 1, opacity: 1, backgroundColor: "transparent", borderColor: "#D4AF37", borderWidth: "1px" },
            inner: { scale: 1, opacity: 1, backgroundColor: "#D4AF37" }
        },
        hover: {
            outer: { scale: 1.5, opacity: 0, backgroundColor: "transparent", borderColor: "#D4AF37", borderWidth: "1px" },
            inner: { scale: 4, opacity: 1, backgroundColor: "rgba(255, 255, 255, 0.8)" }
        },
        drag: {
            outer: { scale: 2.5, opacity: 1, backgroundColor: "rgba(255, 255, 255, 0.1)", borderColor: "transparent", borderWidth: "0px" },
            inner: { scale: 0, opacity: 0, backgroundColor: "transparent" }
        },
        view: {
            outer: { scale: 2.5, opacity: 1, backgroundColor: "rgba(212, 175, 55, 0.2)", borderColor: "transparent", borderWidth: "0px" },
            inner: { scale: 0, opacity: 0, backgroundColor: "transparent" }
        }
    };

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: mousePosition.x, top: mousePosition.y }}
                animate={variants[cursorState].outer}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
            >
                {/* State Labels rendering inside outer ring when applicable */}
                {cursorState === "drag" && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[8px] font-orbitron font-bold tracking-widest text-white">DRAG</motion.span>
                )}
                {cursorState === "view" && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[8px] font-orbitron font-bold tracking-widest text-white">VIEW</motion.span>
                )}
            </motion.div>

            <motion.div
                className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] mix-blend-difference hidden md:block transform -translate-x-1/2 -translate-y-1/2"
                style={{ left: mousePosition.x, top: mousePosition.y }}
                animate={variants[cursorState].inner}
                transition={{ type: "spring", stiffness: 300, damping: 20, mass: 0.2 }}
            />
        </>
    );
};
