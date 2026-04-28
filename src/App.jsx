import { useState, useLayoutEffect, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Hero from './components/Hero';

// Lazy load below-the-fold components — they aren't needed at first paint
const Cursor = lazy(() => import('./components/Cursor'));
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const Tools = lazy(() => import('./components/Tools'));
const Work = lazy(() => import('./components/Work'));
const Projects = lazy(() => import('./components/Projects'));
const Socials = lazy(() => import('./components/Socials'));
const Marquee = lazy(() => import('./components/Marquee'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    if (!loading) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    }
  }, [loading]);

  // Detect touch device — skip the custom cursor on mobile to save repaints
  const isTouchDevice = typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0);

  return (
    <main className="bg-dark text-light selection:bg-accent selection:text-dark">
      <Loader onLoaded={() => setLoading(false)} />
      
      {!loading && (
        <Suspense fallback={null}>
          <>
            <div className="noise-overlay" />
            {!isTouchDevice && <Cursor />}
            <nav className="fixed top-0 left-0 w-full p-10 z-[100] flex justify-between items-center pointer-events-none">
              <div className="font-heading font-black text-2xl tracking-tighter pointer-events-auto cursor-none" data-cursor="HOME">V.</div>
              <div className="flex gap-8 pointer-events-auto">
                <button className="text-[10px] tracking-[0.4em] uppercase font-bold hover:text-accent cursor-none" data-cursor="MENU">Menu</button>
              </div>
            </nav>
            
            <Hero />
            <About />
            <Services />
            <Tools />
            <Marquee />
            <Work />
            <Projects />
            <Socials />
            <Footer />
          </>
        </Suspense>
      )}
    </main>
  );
}

export default App;
