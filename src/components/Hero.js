import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import photo from '../files/turingan.png';
import cv from '../files/cv.pdf';
import { roles, socials } from '../data';
import { useTypewriter } from '../hooks';

const ease = [0.22, 1, 0.36, 1];

function Portrait({ ready }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 150, damping: 20 });

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <motion.div
      className="portrait"
      initial={{ opacity: 0, scale: 0.94, y: 30 }}
      animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1, ease, delay: 0.25 }}
      onPointerMove={onMove}
      onPointerLeave={() => { mx.set(0); my.set(0); }}
    >
      <motion.div className="portrait__frame" style={{ rotateX: rx, rotateY: ry }}>
        <div className="portrait__bg" aria-hidden="true" />
        <img src={photo} alt="Roque Jerico Turingan" className="portrait__img" />
      </motion.div>

      <motion.div
        className="float-card float-card--a"
        initial={{ opacity: 0, x: -24 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease, delay: 0.9 }}
      >
        <span className="float-card__icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 7h16v12H4zM9 7V5h6v2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
        </span>
        <span>
          <strong>Tech Lead</strong>
          <small>Action Auto · Suprah AI</small>
        </span>
      </motion.div>

      <motion.div
        className="float-card float-card--b"
        initial={{ opacity: 0, x: 24 }}
        animate={ready ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease, delay: 1.05 }}
      >
        <strong className="float-card__big">5+</strong>
        <small>years building<br />for the web</small>
      </motion.div>
    </motion.div>
  );
}

export default function Hero({ ready }) {
  const typed = useTypewriter(roles);
  const fade = (d) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, ease, delay: d },
  });
  const words = ['Roque', 'Jerico', 'Turingan'];

  return (
    <section id="top" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__layout">
        <div className="hero__copy">
          <motion.span className="status" {...fade(0.05)}>
            <span className="status__dot" aria-hidden="true" />
            Senior Full Stack Web Developer
          </motion.span>

          <h1 className="hero__name">
            <motion.span className="hero__hi" {...fade(0.12)}>Hi, I’m</motion.span>
            <span className="hero__words">
              {words.map((w, i) => (
                <span className="mask" key={w}>
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={ready ? { y: '0%' } : {}}
                    transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.09 }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p className="hero__role" {...fade(0.55)} aria-label={roles.join(', ')}>
            <span aria-hidden="true">{typed}</span>
            <span className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p className="hero__lede" {...fade(0.65)}>
            I lead the team building Suprah AI, a CRM platform for auto dealerships, and I’ve been
            shipping web applications since 2021 with Next.js, Node.js, TypeScript and AWS.
          </motion.p>

          <motion.div className="hero__cta" {...fade(0.75)}>
            <a href="#contact" className="btn btn--primary">Get in touch</a>
            <a href={cv} download="RJ-Turingan-CV.pdf" className="btn btn--ghost">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 20h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Download CV
            </a>
          </motion.div>

          <motion.ul className="hero__socials" {...fade(0.85)} aria-label="Profiles">
            {socials.slice(0, 2).map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
              </li>
            ))}
            <li className="hero__loc">Remote · Philippines</li>
          </motion.ul>
        </div>

        <Portrait ready={ready} />
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About"><span /></a>
    </section>
  );
}
