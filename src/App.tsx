import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { Hero } from './components/Hero';
import { CustomCursor } from './components/CustomCursor';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
      smoothWheel: true
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <CustomCursor />
      <main className="w-full h-screen overflow-hidden bg-space">
        <Hero />
      </main>
    </>
  );
}

export default App;