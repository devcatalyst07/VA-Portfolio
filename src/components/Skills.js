import { motion } from 'framer-motion';
import { skills } from '../data';
import { SectionHead } from './Section';

const marquee = ['Next.js', 'React', 'TypeScript', 'Node.js', 'AWS', 'Tailwind CSS', 'MongoDB', 'Docker', 'Sitecore', 'AEM', 'Express', 'Git'];

const icons = [
  // Front end: layout
  <path key="fe" d="M3 5h18v14H3zM3 9h18M8 9v10" />,
  // Back end: server stack
  <path key="be" d="M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01" />,
  // Cloud & delivery: cloud
  <path key="cl" d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6 9.5 4.25 4.25 0 0 0 7 18Z" />,
  // Content platforms: document
  <path key="cp" d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
];

function SkillCard({ s, i }) {
  return (
    <motion.article
      className="skill spot"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
    >
      <span className="skill__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {icons[i % icons.length]}
        </svg>
      </span>
      <h3 className="skill__title">{s.title}</h3>
      <p className="skill__blurb">{s.blurb}</p>
      <ul className="skill__list">
        {s.items.map((it) => <li key={it}>{it}</li>)}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead title="Skills & tools">
          The stack I use day to day, from the interface down to the infrastructure.
        </SectionHead>
        <div className="skills">
          {skills.map((s, i) => <SkillCard key={s.title} s={s} i={i} />)}
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
