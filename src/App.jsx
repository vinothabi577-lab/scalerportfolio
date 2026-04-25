import { useState, useLayoutEffect } from 'react';
import Lenis from 'lenis';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Work from './components/Work';
import Marquee from './components/Marquee';
import Footer from './components/Footer';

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

  return (
    <main className="bg-dark text-light selection:bg-accent selection:text-dark">
      <Loader onLoaded={() => setLoading(false)} />
      
      {!loading && (
        <>
          <Cursor />
          <nav className="fixed top-0 left-0 w-full p-10 z-[100] flex justify-between items-center pointer-events-none">
            <div className="font-heading font-black text-2xl tracking-tighter pointer-events-auto cursor-none" data-cursor="HOME">V.</div>
            <div className="flex gap-8 pointer-events-auto">
              <button className="text-[10px] tracking-[0.4em] uppercase font-bold hover:text-accent cursor-none" data-cursor="MENU">Menu</button>
            </div>
          </nav>
          
          <Hero />
          <About />
          <Services />
          <Marquee />
          <Work />
          <Footer />
        </>
      )}
    </main>
  );
}

export default App;
