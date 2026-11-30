import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

type HomeSectionProps = {
  children: ReactNode;
  className: string;
};

export function HomeSection({ children, className }: HomeSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-28, 28]);

  return (
    <motion.section
      ref={ref}
      className={`${className} home-section`}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, visible: {} }}
    >
      <motion.span
        className="home-section__line"
        aria-hidden="true"
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span className="home-section__watermark" aria-hidden="true" style={{ y: reducedMotion ? 0 : y }} />
      {children}
    </motion.section>
  );
}
