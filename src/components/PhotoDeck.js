import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import p1 from '../files/hero/rj-1.jpg';
import p2 from '../files/hero/rj-2.jpg';
import p3 from '../files/hero/rj-3.jpg';
import p4 from '../files/hero/rj-4.jpg';
import p5 from '../files/hero/rj-5.jpg';

const photos = [
  { src: p1, file: 'rj_portrait.jpg', alt: 'Roque Jerico Turingan in a formal portrait' },
  { src: p2, file: 'rj_studio.jpg', alt: 'Black and white studio photo of RJ in glasses' },
  { src: p3, file: 'rj_graduation.jpg', alt: 'RJ at his NCST graduation' },
  { src: p4, file: 'rj_gala.jpg', alt: 'RJ on a red carpet in a beige coat' },
  { src: p5, file: 'rj_event.jpg', alt: 'RJ dancing at an event' },
];

const INTERVAL = 4200;
const ease = [0.22, 1, 0.36, 1];

// Position of each card relative to the front of the deck.
const slot = (p) => {
  if (p === 0) return { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, zIndex: 5 };
  if (p === 1) return { x: 34, y: -18, rotate: 5, scale: 0.94, opacity: 0.9, zIndex: 4 };
  if (p === 2) return { x: 62, y: -34, rotate: 10, scale: 0.88, opacity: 0.55, zIndex: 3 };
  return { x: 80, y: -46, rotate: 14, scale: 0.84, opacity: 0, zIndex: 1 };
};

function Hud({ file, index, total }) {
  return (
    <div className="hud" aria-hidden="true">
      <span className="hud__corner hud__corner--tl" />
      <span className="hud__corner hud__corner--tr" />
      <span className="hud__corner hud__corner--bl" />
      <span className="hud__corner hud__corner--br" />
      <span className="hud__scan" />
      <div className="hud__top">
        <span className="hud__chip"><i className="hud__rec" />{file}</span>
      </div>
      <div className="hud__bottom">
        <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        <span className="hud__bars"><i /><i /><i /><i /></span>
      </div>
    </div>
  );
}

export default function PhotoDeck({ ready }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const n = photos.length;

  useEffect(() => {
    if (!ready) return undefined;
    const t = setTimeout(() => setEntered(true), 1200);
    return () => clearTimeout(t);
  }, [ready]);

  const next = useCallback(() => setIndex((i) => (i + 1) % n), [n]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + n) % n), [n]);

  useEffect(() => {
    if (!ready || paused || reduce) return undefined;
    const t = setInterval(() => {
      if (!document.hidden) next();
    }, INTERVAL);
    return () => clearInterval(t);
  }, [ready, paused, reduce, next, index]);

  return (
    <div
      className="deck"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="deck__stage" role="group" aria-roledescription="carousel" aria-label="Photos of RJ">
        {photos.map((ph, i) => {
          const p = (i - index + n) % n;
          const front = p === 0;
          return (
            <motion.div
              key={ph.file}
              className={`deck__card ${front ? 'is-front' : ''}`}
              initial={{ opacity: 0, y: 60, rotate: 0, scale: 0.9 }}
              animate={ready ? slot(p) : { opacity: 0, y: 60 }}
              transition={{ duration: 0.75, ease, delay: entered ? 0 : 0.25 + p * 0.1 }}
              style={{ zIndex: slot(p).zIndex }}
              drag={front ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70) next();
                else if (info.offset.x > 70) prev();
              }}
              aria-hidden={!front}
            >
              <img src={ph.src} alt={front ? ph.alt : ''} draggable="false" loading={i < 2 ? 'eager' : 'lazy'} />
              <div className="deck__shade" />
              {front && <Hud file={ph.file} index={i} total={n} />}
            </motion.div>
          );
        })}
      </div>

      <div className="deck__controls">
        <button type="button" className="icon-btn" onClick={prev} aria-label="Previous photo">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m15 6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="deck__dots">
          {photos.map((ph, i) => (
            <button
              key={ph.file}
              type="button"
              className={`deck__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
            >
              {i === index && !paused && !reduce && (
                <motion.i key={index} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: INTERVAL / 1000, ease: 'linear' }} />
              )}
            </button>
          ))}
        </div>
        <button type="button" className="icon-btn" onClick={next} aria-label="Next photo">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      <AnimatePresence>
        {ready && (
          <>
            <motion.div
              className="float-card float-card--a"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease, delay: 0.9 }}
            >
              <span className="float-card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
              <span>
                <strong>Tech Lead</strong>
                <small>Action Auto · Suprah AI</small>
              </span>
            </motion.div>
            <motion.div
              className="float-card float-card--b"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease, delay: 1.05 }}
            >
              <strong className="float-card__big">5+</strong>
              <small>years building<br />for the web</small>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
