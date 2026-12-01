import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DesignPage() {
    return (
        <main className="bg-pagani-black min-h-screen pt-32">
            <Navbar />
            <div className="max-w-screen-xl mx-auto px-6 py-20 min-h-[70vh] flex flex-col justify-center">
                <div className="inline-flex items-center gap-4 mb-6 text-pagani-gold">
                    <span className="w-12 h-px bg-pagani-gold"></span>
                    <span className="font-rajdhani uppercase tracking-[0.3em] font-bold text-sm">Philosophy</span>
                </div>
                <h1 className="font-orbitron text-5xl md:text-7xl uppercase text-white tracking-[0.1em] mb-10">
                    Art & Science
                </h1>
                <div className="grid md:grid-cols-2 gap-16">
                    <p className="text-white/60 font-rajdhani text-xl leading-relaxed font-light">
                        The Pagani Zonda R represents the ultimate expression of Horacio Pagani's vision: an uncompromised track machine where aesthetics and advanced aerodynamics are intrinsically linked.
                    </p>
                    <div className="h-64 bg-carbon-gray border border-white/10 flex items-center justify-center bg-carbon shadow-2xl">
                        <span className="font-orbitron text-white/30 tracking-[0.3em] uppercase">Carbon-Titanium Core</span>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
