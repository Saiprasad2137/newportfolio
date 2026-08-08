import { useState } from 'react';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { CustomCursor } from './components/layout/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { TechArsenal } from './components/skills/TechArsenal';
import { FeaturedProjects } from './components/projects/FeaturedProjects';
import { InteractiveGlobe } from './components/3d/InteractiveGlobe';
import { Achievements } from './components/achievements/Achievements';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { CommandTerminalModal } from './components/terminal/CommandTerminalModal';
import { KonamiEgg } from './components/eastereggs/KonamiEgg';
import { ParticleCanvas } from './components/hero/ParticleCanvas';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="bg-background text-slate-100 min-h-screen relative font-sans selection:bg-blue-500 selection:text-white">
      {/* Global Particles.js Constellation Network Canvas */}
      <ParticleCanvas />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Custom Glowing Mouse Follower */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Main Page Layout Sections */}
      <main className="relative z-10">
        <Hero onOpenTerminal={() => setTerminalOpen(true)} />
        <About />
        <TechArsenal />
        <FeaturedProjects />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InteractiveGlobe />
        </div>
        <Achievements />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Raycast-style Command Terminal */}
      <CommandTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Secret Easter Egg Listener */}
      <KonamiEgg />
    </div>
  );
}
