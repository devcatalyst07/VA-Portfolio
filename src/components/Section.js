import { motion } from 'framer-motion';

export const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-10% 0px' },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

export function SectionHead({ title, children }) {
  return (
    <motion.header className="section-head" {...reveal}>
      <h2 className="section-head__title">{title}</h2>
      {children && <p className="section-head__sub">{children}</p>}
    </motion.header>
  );
}
