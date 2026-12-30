import { MotionConfig } from "framer-motion";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import MouseEffects from "@/components/ui/MouseEffects";
import { HeadSEO } from "@/components/HeadSEO";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#070a12] text-slate-100 selection:bg-cyan-400/25 selection:text-cyan-200 overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070a12] focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Fixed Three.js Atmospheric Backdrop */}
        <AmbientBackground className="fixed inset-0 z-0 pointer-events-none" />

        {/* Subtle click feedback rings without distracting corner dock */}
        <MouseEffects
          interactionMode="rings"
          color="#22d3ee"
          duration={0.45}
          effectSize={80}
          strokeWidth={1.5}
          showDock={false}
        />

        <HeadSEO />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Hero />
            <Services />
            <Projects />
            <Skills />
            <About />
            <Experience />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
