import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import './styles.css';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Console from './components/Console';
import { useTheme } from './hooks';

const MIN_LOADER_MS = 1400;

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [ready, setReady] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  // Hold the loader until the page has loaded and a short minimum has passed, then fade it out.
  useEffect(() => {
    const started = performance.now();
    const finish = () => {
      const wait = Math.max(0, MIN_LOADER_MS - (performance.now() - started));
      setTimeout(() => {
        const boot = document.getElementById('boot');
        if (boot) {
          boot.classList.add('is-done');
          setTimeout(() => boot.remove(), 700);
        }
        setReady(true);
      }, wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    return () => window.removeEventListener('load', finish);
  }, []);

  // Cursor-following spotlight on any element with the .spot class.
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest && e.target.closest('.spot');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero ready={ready} theme={theme} />
        <Console />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
