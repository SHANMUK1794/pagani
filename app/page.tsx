"use client";
import React, { useRef } from "react";
import { useScroll } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ZondaScrollCanvas } from "@/components/ZondaScrollCanvas";
import { ZondaExperience } from "@/components/ZondaExperience";
import { SpecsGrid } from "@/components/SpecsGrid";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black min-h-screen selection:bg-pagani-gold selection:text-black font-rajdhani">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-pagani-black">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/zonda-sequence"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-pagani-black shadow-[0_-30px_50px_rgba(0,0,0,1)]">
        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
