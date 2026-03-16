import { useEffect, useState } from 'react';
import { Navbar } from './components/navbar';
import { Hero } from './components/hero';
import { About } from './components/about';
import { Work } from './components/work';
import { Stack } from './components/stack';
import { Contact } from './components/contact';
import { Footer } from './components/footer';
import { Starfield } from './components/starfield';
import { CustomCursor } from './components/custom-cursor';

function NebulaDivider() {
  return (
    <div className="w-full flex justify-center py-4">
      <div
        className="w-full max-w-[700px] h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(0,212,255,0.15), rgba(123,94,167,0.15), transparent)',
        }}
      />
    </div>
  );
}

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollableHeight = documentHeight - windowHeight;
      const progress = scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen text-[#e8eaf0] relative overflow-x-hidden"
      style={{ backgroundColor: '#03050f' }}
    >
      {/* Animated star field */}
      <Starfield />

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      <Navbar scrollProgress={scrollProgress} />

      <main className="relative z-10">
        <section id="hero">
          <Hero />
        </section>

        <NebulaDivider />

        <section id="about">
          <About />
        </section>

        <NebulaDivider />

        <section id="work">
          <Work />
        </section>

        <NebulaDivider />

        <section id="stack">
          <Stack />
        </section>

        <NebulaDivider />

        <section id="contact">
          <Contact />
        </section>

        <Footer />
      </main>

      <style>{`
        html {
          scroll-behavior: smooth;
        }

        /* Hide default cursor on desktop */
        @media (min-width: 768px) {
          *, a, button {
            cursor: none !important;
          }
        }
      `}</style>
    </div>
  );
}
