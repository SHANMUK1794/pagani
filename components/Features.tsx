import React from 'react';

export const Features = () => {
    return (
        <section className="py-24 bg-[#0a0a0a] text-white relative z-20 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="font-orbitron text-4xl uppercase tracking-[0.2em] mb-12 text-center">Unmatched Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 font-rajdhani">
                    <div className="space-y-4">
                        <h3 className="text-2xl text-pagani-gold uppercase tracking-widest">Aerodynamics</h3>
                        <p className="text-lg text-white/70 leading-relaxed">
                            Every surface of the Zonda R is designed for maximum downforce and minimal drag. The massive rear wing, combined with underbody ground effects, ensures incredible cornering speeds.
                        </p>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-2xl text-pagani-gold uppercase tracking-widest">Materials</h3>
                        <p className="text-lg text-white/70 leading-relaxed">
                            The central monocoque is woven entirely from Carbon-Titanium, offering unbelievable torsional rigidity while keeping the overall mass to an absolute minimum.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
