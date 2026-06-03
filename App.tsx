import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solutions } from './components/Solutions';
import { Timeline } from './components/Timeline';
import { Impact } from './components/Impact';
import { Values, Community, Education, FinalCTA } from './components/ContentSections';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { Sun, Moon } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return (localStorage.getItem('regen_theme') as 'light' | 'dark') || 'light';
    } catch {
      return 'light';
    }
  });

  // Load user session on startup
  useEffect(() => {
    try {
      const email = localStorage.getItem('regen_current_user');
      if (email) {
        const users = JSON.parse(localStorage.getItem('regen_users') || '[]');
        const existing = users.find((u: any) => u.email.toLowerCase() === email.toLowerCase());
        if (existing) {
          setUser({ email: existing.email, name: existing.name });
        }
      }
    } catch (e) {
      console.error("Error restoring session:", e);
    }
  }, []);

  // Update DOM when theme state changes
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('regen_theme', theme);
    } catch (e) {
      console.error("Error setting theme:", e);
    }
  }, [theme]);

  const handleGetStarted = () => {
    if (user) {
      setView('dashboard');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleAuthSuccess = (userData: { email: string; name: string }) => {
    setUser(userData);
    setView('dashboard');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLogout = () => {
    localStorage.removeItem('regen_current_user');
    setUser(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <main className="w-full min-h-screen bg-stone-50 dark:bg-forest-950 text-stone-800 dark:text-stone-100 overflow-x-hidden transition-colors duration-300">
      {view === 'landing' ? (
        <>
          {/* Navigation Overlay (Sticky) */}
          <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center text-white transition-all duration-300
            bg-stone-900/80 dark:bg-forest-950/80 backdrop-blur-md border-b border-white/10 dark:border-forest-850/30 shadow-lg shadow-black/5
            md:bg-transparent md:backdrop-blur-none md:border-none md:shadow-none md:mix-blend-difference md:pointer-events-none">
            <div 
              onClick={() => { setView('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="font-serif text-2xl font-bold cursor-pointer pointer-events-auto hover:text-nature-300 transition-colors"
            >
              Regen.
            </div>
            
            <div className="flex items-center gap-4 pointer-events-auto">
              {/* High-Contrast Theme Toggle Switch */}
              <button 
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="bg-white/10 dark:bg-forest-900/40 border border-white/20 dark:border-forest-700/60 hover:bg-white/20 dark:hover:bg-forest-800/80 p-2 rounded-full transition-all text-white flex items-center justify-center shadow-md active:scale-95"
                title={theme === 'light' ? "Switch to Deep Forest Theme" : "Switch to Light Theme"}
                id="theme-toggler"
              >
                {theme === 'light' ? (
                  <Moon size={16} className="text-amber-200" />
                ) : (
                  <Sun size={16} className="text-amber-400" />
                )}
              </button>

              {user ? (
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-block text-xs font-semibold uppercase tracking-wider text-stone-200">
                    Guardian: {user.name}
                  </span>
                  <button 
                    onClick={() => { setView('dashboard'); window.scrollTo({ top: 0, behavior: 'instant' }); }}
                    className="bg-nature-600 hover:bg-nature-750 px-6 py-2 rounded-full border border-nature-500/20 transition-all text-sm font-medium"
                  >
                    Dashboard
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleGetStarted}
                  className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-all text-sm font-medium"
                >
                  Get Started
                </button>
              )}
            </div>
          </nav>

          <Hero onGetStarted={handleGetStarted} />
          <Problem />
          <Solutions />
          <Timeline />
          <Impact />
          <Values />
          <Community />
          <Education />
          <FinalCTA onGetStarted={handleGetStarted} />
          <Footer />
        </>
      ) : (
        <Dashboard 
          user={user} 
          onLogout={handleLogout} 
          onBackToLanding={() => { setView('landing'); window.scrollTo({ top: 0, behavior: 'instant' }); }} 
          theme={theme}
          setTheme={setTheme}
        />
      )}

      {/* Interactive Account Login / Registration Flow */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={handleAuthSuccess} 
      />
    </main>
  );
};

export default App;
