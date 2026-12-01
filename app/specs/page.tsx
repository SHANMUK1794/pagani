import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const specsData = [
    { category: "Engine", detail: "Mercedes-Benz AMG V12, 6.0 liters" },
    { category: "Power", detail: "750 HP at 7500 RPM" },
    { category: "Torque", detail: "710 Nm at 5700 RPM" },
    { category: "Transmission", detail: "Xtrac 6-speed sequential" },
    { category: "Chassis", detail: "Carbon-Titanium Monocoque" },
    { category: "Weight", detail: "1070 kg (Dry)" },
    { category: "Brakes", detail: "Brembo carbon-ceramic" },
];

export default function SpecsPage() {
    return (
        <main className="bg-pagani-black min-h-screen pt-32">
            <Navbar />
            <div className="max-w-screen-xl mx-auto px-6 py-20">
                <h1 className="font-orbitron text-5xl md:text-7xl uppercase text-white tracking-[0.1em] mb-16 border-b border-white/10 pb-10">
                    Technical Specifications
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12 max-w-4xl font-rajdhani">
                    {specsData.map((spec, index) => (
                        <div key={index} className="group relative">
                            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-pagani-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <h3 className="text-pagani-gold uppercase tracking-[0.2em] text-sm mb-2">{spec.category}</h3>
                            <p className="text-white text-2xl tracking-wide">{spec.detail}</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
