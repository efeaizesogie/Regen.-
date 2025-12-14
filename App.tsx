import React from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solutions } from './components/Solutions';
import { Timeline } from './components/Timeline';
import { Impact } from './components/Impact';
import { Values, Community, Education, FinalCTA } from './components/ContentSections';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="w-full min-h-screen bg-stone-50 overflow-x-hidden">
      {/* Navigation Overlay (Sticky) */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center text-white transition-all duration-300
        bg-stone-900/80 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/5
        md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none md:mix-blend-difference md:pointer-events-none">
        <div className="font-serif text-2xl font-bold pointer-events-auto">Regen.</div>
        <button className="pointer-events-auto bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-all text-sm font-medium">
          Get Started
        </button>
      </nav>

      <Hero />
      <Problem />
      <Solutions />
      <Timeline />
      <Impact />
      <Values />
      <Community />
      <Education />
      <FinalCTA />
      <Footer />
    </main>
  );
};

export default App;