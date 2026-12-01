"use client"

import { MotionValue, useTransform, motion } from "framer-motion"

type Props = {
    scrollYProgress: MotionValue<number>
}

export default function Speedometer({ scrollYProgress }: Props) {

    const speed = useTransform(scrollYProgress, [0, 1], [0, 350])
    const rotateNeedle = useTransform(scrollYProgress, [0, 1], [-90, 90])

    return (
        <div className="absolute bottom-12 left-12 z-20 pointer-events-none hidden md:block">

            <div className="relative w-40 h-40 border border-carbon-gray rounded-full flex flex-col items-center justify-center backdrop-blur-md bg-black/40 shadow-[0_0_20px_rgba(0,0,0,0.8)]">

                {/* Gauge Background */}
                <div className="absolute inset-0 rounded-full border border-pagani-gold/40 shadow-inner"></div>

                {/* Needle */}
                <motion.div
                    style={{ rotate: rotateNeedle }}
                    className="absolute w-[2px] h-16 bg-bright-gold origin-bottom bottom-1/2 drop-shadow-[0_0_8px_#FFD700] rounded-full"
                />

                {/* Speed text */}
                <div className="text-center mt-10 z-10">
                    <motion.div className="text-3xl font-bold text-white font-orbitron drop-shadow-md leading-none">
                        <motion.span>{useTransform(speed, (v) => Math.round(v))}</motion.span>
                    </motion.div>

                    <p className="text-[10px] tracking-[0.2em] text-pagani-gold uppercase mt-1">
                        KM/H
                    </p>
                </div>

            </div>

            {/* RPM Bar */}
            <div className="mt-4 p-2 w-40 h-auto bg-black/40 backdrop-blur-md border border-white/10 flex flex-col gap-1 items-start shadow-xl">
                <span className="text-[8px] text-white/50 tracking-widest font-orbitron uppercase">RPM</span>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        style={{ scaleX: scrollYProgress }}
                        className="h-full bg-bright-gold origin-left shadow-[0_0_10px_#FFD700]"
                    />
                </div>
            </div>

        </div>
    )
}
