import { useState } from 'react';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/hero/Hero';
import { AuroraBackground } from './components/hero/AuroraBackground';
import { About } from './components/about/About';
import { TechArsenal } from './components/skills/TechArsenal';
import { FeaturedProjects } from './components/projects/FeaturedProjects';
import { GithubActivity } from './components/github/GithubActivity';
import { CareerTimeline } from './components/about/CareerTimeline';
import { InteractiveGlobe } from './components/3d/InteractiveGlobe';
import { Achievements } from './components/achievements/Achievements';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import { CommandTerminalModal } from './components/terminal/CommandTerminalModal';
import { KonamiEgg } from './components/eastereggs/KonamiEgg';
import { ErrorBoundary } from './components/common/ErrorBoundary';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <div className="bg-[#F5EFE6] text-[#221D18] min-h-screen relative font-sans selection:bg-[#B4532A] selection:text-[#FBF8F3]">
      <AuroraBackground />
      <ScrollProgress />
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      <ErrorBoundary fallbackTitle="Failed to render portfolio section">
        <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
          <Hero />
          <FeaturedProjects />
          <Achievements />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ErrorBoundary fallbackTitle="GitHub activity unavailable">
              <GithubActivity />
            </ErrorBoundary>
          </div>
          <TechArsenal />
          <CareerTimeline />
          <About />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <InteractiveGlobe />
          </div>
          <ContactSection />
        </main>
      </ErrorBoundary>

      <Footer />

      <CommandTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      <KonamiEgg />
    </div>
  );
}
