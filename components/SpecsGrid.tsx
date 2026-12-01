import React from 'react';

export const SpecsGrid = () => {
    return (
        <section className="py-24 bg-pagani-black text-white relative z-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="font-orbitron text-4xl uppercase tracking-[0.2em] mb-12 text-center">Specifications</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center font-rajdhani">
                    <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
                        <div className="text-pagani-gold text-5xl font-bold mb-2">V12</div>
                        <div className="text-xl uppercase tracking-widest text-white/70">Engine Layout</div>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
                        <div className="text-pagani-gold text-5xl font-bold mb-2">750</div>
                        <div className="text-xl uppercase tracking-widest text-white/70">Horsepower</div>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
                        <div className="text-pagani-gold text-5xl font-bold mb-2">1070</div>
                        <div className="text-xl uppercase tracking-widest text-white/70">Dry Weight (kg)</div>
                    </div>
                </div>
            </div>
        </section>
    );
};
