import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export const NarrativeScene = ({
    text,
    subtitle,
    align = "center"
}: {
    text: string,
    subtitle: string,
    align?: "left" | "center" | "right"
}) => {
    const containerRef = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "center center"]
    });

    const words = text.split(" ");

    return (
        <div
            ref={containerRef}
            className={`min-h-screen flex flex-col justify-center px-6 md:px-24 py-32 z-10 relative pointer-events-none mix-blend-difference ${align === "left" ? "items-start text-left" :
                    align === "right" ? "items-end text-right" :
                        "items-center text-center"
                }`}
        >
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block border border-pagani-gold/30 px-6 py-2 text-pagani-gold tracking-[0.3em] text-xs uppercase bg-pagani-gold/5 mb-8 backdrop-blur-sm"
            >
                {subtitle}
            </motion.div>

            <h2 className="font-orbitron uppercase text-4xl md:text-6xl lg:text-8xl text-white tracking-[0.1em] leading-tight flex flex-wrap gap-x-[1ch] gap-y-4 max-w-5xl">
                {words.map((word, i) => {
                    // Calculate individual word reveal based on global scroll progress through this container
                    const start = i / words.length;
                    const end = start + (1 / words.length);
                    const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
                    const filter = useTransform(scrollYProgress, [start, end], ["blur(10px)", "blur(0px)"]);
                    const y = useTransform(scrollYProgress, [start, end], [20, 0]);

                    return (
                        <motion.span key={i} style={{ opacity, filter, y }} className="inline-block">
                            {word}
                        </motion.span>
                    );
                })}
            </h2>
        </div>
    );
};
