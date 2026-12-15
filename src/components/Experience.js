import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { experience, education } from '../data';
import { fmt, months, duration } from '../hooks';
import { SectionHead, reveal } from './Section';

function totalMonths(c) {
  const starts = c.roles.map((r) => r.start);
  const first = starts.reduce((a, b) => (a[0] * 12 + a[1] <= b[0] * 12 + b[1] ? a : b));
  const ends = c.roles.map((r) => r.end);
  const last = ends.includes(null)
    ? null
    : ends.reduce((a, b) => (a[0] * 12 + a[1] >= b[0] * 12 + b[1] ? a : b));
  return months(first, last);
}

function Role({ role, multi, current }) {
  return (
    <li className={`role ${multi ? 'role--multi' : ''}`}>
      {multi && <span className={`role__dot ${current ? 'is-current' : ''}`} aria-hidden="true" />}
      <div className="role__head">
        <h4 className="role__title">{role.title}</h4>
        {current && <span className="badge">Present</span>}
      </div>
      {role.type && <p className="role__type">{role.type}</p>}
      <p className="role__dates">
        {fmt(role.start)} – {fmt(role.end)} · {duration(months(role.start, role.end))}
      </p>
      {role.summary && <p className="role__summary">{role.summary}</p>}
    </li>
  );
}

function Company({ c }) {
  const multi = c.roles.length > 1;
  const current = c.roles.some((r) => r.end === null);
  const place = [c.location, c.mode].filter(Boolean).join(' · ');

  return (
    <motion.article
      className={`company spot ${current ? 'company--current' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="company__node" aria-hidden="true" />
      <div className="company__mark" aria-hidden="true">{c.mark}</div>

      <div className="company__body">
        {multi ? (
          <>
            <h3 className="company__name">{c.company}</h3>
            <p className="company__meta">
              {[c.type, duration(totalMonths(c))].filter(Boolean).join(' · ')}
            </p>
            {place && <p className="company__place">{place}</p>}
            <ol className="roles">
              {c.roles.map((r, i) => (
                <Role key={i} role={r} multi current={r.end === null} />
              ))}
            </ol>
          </>
        ) : (
          <>
            <div className="role__head">
              <h3 className="company__name">{c.roles[0].title}</h3>
              {current && <span className="badge">Present</span>}
            </div>
            <p className="company__org">{[c.company, c.type].filter(Boolean).join(' · ')}</p>
            <p className="role__dates">
              {fmt(c.roles[0].start)} – {fmt(c.roles[0].end)} ·{' '}
              {duration(months(c.roles[0].start, c.roles[0].end))}
            </p>
            {place && <p className="company__place">{place}</p>}
            <p className="role__summary">{c.roles[0].summary}</p>
          </>
        )}

        {c.skills?.length > 0 && (
          <ul className="chips" aria-label="Skills">
            {c.skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        )}
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <section id="experience" className="section section--alt">
      <div className="wrap">
        <SectionHead title="Experience">
          Five years across product teams, enterprise platforms, the classroom and freelance work.
        </SectionHead>

        <div className="timeline" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.div className="timeline__fill" style={{ scaleY: draw }} />
          </div>
          {experience.map((c) => (
            <Company key={c.company} c={c} />
          ))}
        </div>

        <motion.div className="edu" {...reveal}>
          <h3 className="edu__title">Education</h3>
          <div className="edu__grid">
            {education.map((e, i) => (
              <motion.div
                key={e.detail}
                className="edu__card spot"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="edu__detail">{e.detail}</p>
                <p className="edu__school">{e.school}</p>
                <p className="edu__note">{e.note}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
