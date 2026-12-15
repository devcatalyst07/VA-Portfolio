import { motion } from 'framer-motion';
import portrait from '../files/portrait.jpg';
import { industries } from '../data';
import { SectionHead, reveal } from './Section';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead title="About me" />
        <div className="about">
          <motion.figure className="about__photo" {...reveal}>
            <div className="about__frame">
              <img src={portrait} alt="Portrait of Roque Jerico Turingan" loading="lazy" />
            </div>
            <figcaption>
              <strong>Roque Jerico “RJ” Turingan</strong>
              <span>Senior Full Stack Web Developer · Tech Lead</span>
            </figcaption>
          </motion.figure>

          <motion.div className="about__text" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
            <p className="about__lead">
              I build web products that people use every day, and I lead the developers who build
              them with me.
            </p>
            <p>
              I’m a Senior Full Stack Web Developer and Tech Lead at Action Auto Sales &amp; Finance in
              Orem, Utah, working remotely. My team builds Suprah AI, a CRM platform for auto
              dealerships. I own the architecture, security and access control, and I see releases
              through from the interface to the AWS services behind it.
            </p>
            <p>
              Before that I was a Front-end Software Engineer at Manulife, where I built U.S.
              Retirement loan application microsites from scratch, and I taught Computer Engineering at
              the National College of Science and Technology. I started out in IT support and freelance
              MERN projects in 2021.
            </p>

            <dl className="facts">
              <div><dt>Experience</dt><dd>5+ years</dd></div>
              <div><dt>Current role</dt><dd>Tech Lead</dd></div>
              <div><dt>Industries</dt><dd>{industries.length}</dd></div>
            </dl>

            <div className="about__industries">
              <h3>Industries I’ve worked in</h3>
              <ul>
                {industries.map((i, k) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + k * 0.04, type: 'spring', stiffness: 260, damping: 20 }}
                  >
                    {i}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
