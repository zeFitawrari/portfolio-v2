import { lazy, Suspense, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Experience } from '@/components/sections/Experience';
import { Projects } from '@/components/sections/Projects';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { profile } from '@/data/profile';
import { useActiveSectionObserver } from '@/hooks/useActiveSection';
import { useMobileMenuOpen, useUIStore } from '@/store/useUIStore';

const MobileMenu = lazy(() =>
  import('@/components/layout/MobileMenu').then((mod) => ({
    default: mod.MobileMenu,
  }))
);

const SECTION_IDS = profile.nav.map((item) => item.id);

export function App() {
  useActiveSectionObserver(SECTION_IDS);
  const mobileMenuOpen = useMobileMenuOpen();

  useEffect(() => {
    const attr = document.documentElement.dataset.theme;
    if ((attr === 'light' || attr === 'dark') && useUIStore.getState().theme !== attr) {
      useUIStore.setState({ theme: attr });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-accent-btn)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-on-accent)]"
      >
        Skip to main content
      </a>

      <Navbar />
      {mobileMenuOpen && (
        <Suspense fallback={null}>
          <MobileMenu />
        </Suspense>
      )}

      <main id="main-content" className="flex-1 pt-24">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
