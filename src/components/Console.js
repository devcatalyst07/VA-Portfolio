import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import logo from '../files/logo.png';
import { reveal } from './Section';

const script = [
  { cmd: 'whoami', out: ['Roque Jerico Turingan', 'Senior Full Stack Web Developer · Tech Lead'] },
  { cmd: 'cat role.txt', out: ['Leading the Action Devs Team', 'Building Suprah AI, a CRM for auto dealerships'] },
  { cmd: 'ls ./stack', out: ['next.js  node.js  typescript  aws  tailwind  mongodb'] },
  { cmd: 'echo $LOCATION', out: ['Remote · Philippines (UTC+8)'] },
];

function Terminal() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(reduce ? script[0].cmd : '');
  const [showOut, setShowOut] = useState(!!reduce);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (reduce) {
      setHistory(script.slice(0, -1));
      setStep(script.length - 1);
      setTyped(script[script.length - 1].cmd);
      setShowOut(true);
      return undefined;
    }
    const cur = script[step];
    let t;
    if (typed.length < cur.cmd.length) {
      t = setTimeout(() => setTyped(cur.cmd.slice(0, typed.length + 1)), 70 + Math.random() * 60);
    } else if (!showOut) {
      t = setTimeout(() => setShowOut(true), 350);
    } else {
      t = setTimeout(() => {
        const nextStep = (step + 1) % script.length;
        setHistory((h) => (nextStep === 0 ? [] : [...h, cur].slice(-2)));
        setStep(nextStep);
        setTyped('');
        setShowOut(false);
      }, 2200);
    }
    return () => clearTimeout(t);
  }, [typed, showOut, step, reduce]);

  const Line = ({ cmd }) => (
    <p className="term__line"><span className="term__ps">rj@portfolio</span><span className="term__path">:~$</span> {cmd}</p>
  );

  return (
    <div className="term" aria-label="Terminal summary">
      <div className="term__bar" aria-hidden="true">
        <i /><i /><i />
        <span>zsh — rj@portfolio</span>
      </div>
      <div className="term__body" aria-live="off">
        {history.map((h) => (
          <div key={h.cmd} className="term__block">
            <Line cmd={h.cmd} />
            {h.out.map((o) => <p key={o} className="term__out">{o}</p>)}
          </div>
        ))}
        <div className="term__block">
          <p className="term__line">
            <span className="term__ps">rj@portfolio</span><span className="term__path">:~$</span> {typed}
            {!showOut && <span className="term__caret" />}
          </p>
          {showOut && script[step].out.map((o, i) => (
            <motion.p key={o} className="term__out" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}>
              {o}
            </motion.p>
          ))}
          {showOut && <p className="term__line"><span className="term__ps">rj@portfolio</span><span className="term__path">:~$</span> <span className="term__caret" /></p>}
        </div>
      </div>
    </div>
  );
}

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

function Clock({ now, zone, city, note }) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const h = Number(parts.hour) % 24;
  const m = Number(parts.minute);
  const s = Number(parts.second);
  const display = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' }).format(now);

  return (
    <div className="clock">
      <svg viewBox="0 0 60 60" className="clock__face" aria-hidden="true">
        <circle cx="30" cy="30" r="27" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line key={i} x1="30" y1="5" x2="30" y2={i % 3 ? 8 : 10} transform={`rotate(${i * 30} 30 30)`} />
        ))}
        <line className="clock__h" x1="30" y1="30" x2="30" y2="17" transform={`rotate(${(h % 12) * 30 + m * 0.5} 30 30)`} />
        <line className="clock__m" x1="30" y1="30" x2="30" y2="11" transform={`rotate(${m * 6 + s * 0.1} 30 30)`} />
        <line className="clock__s" x1="30" y1="34" x2="30" y2="9" transform={`rotate(${s * 6} 30 30)`} />
        <circle className="clock__pin" cx="30" cy="30" r="2" />
      </svg>
      <div>
        <p className="clock__time">{display}</p>
        <p className="clock__city">{city}</p>
        <p className="clock__note">{note}</p>
      </div>
    </div>
  );
}

const orbit = ['Next.js', 'React', 'Node.js', 'AWS', 'TypeScript', 'MongoDB', 'Tailwind', 'Docker'];

function Orbit() {
  return (
    <div className="orbit" aria-label="Core stack: Next.js, React, Node.js, AWS, TypeScript, MongoDB, Tailwind, Docker">
      <span className="orbit__ring orbit__ring--1" aria-hidden="true" />
      <span className="orbit__ring orbit__ring--2" aria-hidden="true" />
      <div className="orbit__core" aria-hidden="true"><img src={logo} alt="" className="logo" /></div>
      <div className="orbit__spin orbit__spin--outer" aria-hidden="true">
        {orbit.slice(0, 5).map((t, i) => (
          <span key={t} className="orbit__item" style={{ '--a': `${(360 / 5) * i}deg`, '--r': 'var(--r-outer)' }}>
            <b>{t}</b>
          </span>
        ))}
      </div>
      <div className="orbit__spin orbit__spin--inner" aria-hidden="true">
        {orbit.slice(5).map((t, i) => (
          <span key={t} className="orbit__item" style={{ '--a': `${(360 / 3) * i + 30}deg`, '--r': 'var(--r-inner)' }}>
            <b>{t}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Console() {
  const now = useNow();
  return (
    <section id="now" className="section section--tight">
      <div className="wrap">
        <div className="bento">
          <motion.div className="tile tile--term spot" {...reveal}>
            <Terminal />
          </motion.div>

          <motion.div className="tile tile--clocks spot" {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
            <p className="tile__label"><span className="live-dot" aria-hidden="true" />Time zones I work across</p>
            <Clock now={now} zone="Asia/Manila" city="Manila, Philippines" note="Where I work from" />
            <div className="tile__divider" />
            <Clock now={now} zone="America/Denver" city="Orem, Utah" note="Action Auto’s home base" />
          </motion.div>

          <motion.div className="tile tile--orbit spot" {...reveal} transition={{ ...reveal.transition, delay: 0.16 }}>
            <p className="tile__label">Core stack</p>
            <Orbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
