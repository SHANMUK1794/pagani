import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnimatedStats } from "@/components/AnimatedStats";

export default function PerformancePage() {
    return (
        <main className="bg-pagani-black min-h-screen pt-32">
            <Navbar />
            <div className="max-w-screen-xl mx-auto px-6 py-20 min-h-[50vh] flex flex-col justify-center text-center">
                <h1 className="font-orbitron text-5xl md:text-7xl uppercase text-white tracking-[0.1em] mb-10">
                    Track Dominance
                </h1>
                <p className="text-white/60 font-rajdhani text-xl leading-relaxed font-light max-w-2xl mx-auto">
                    Born for the Nürburgring. The Zonda R strips away all road regulations to deliver the purest, most visceral driving experience possible.
                </p>
            </div>

            {/* Reuse the AnimatedStats component for the Performance page */}
            <AnimatedStats />

            <Footer />
        </main>
    );
}
