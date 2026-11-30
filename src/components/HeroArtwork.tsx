import { useRef, type PointerEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

export function HeroArtwork() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 70, damping: 20 });
  const rotateX = useSpring(pointerY, { stiffness: 70, damping: 20 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const drift = useTransform(scrollYProgress, [0, 1], [-18, 30]);

  function moveArtwork(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 13);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -13);
  }

  function resetArtwork() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      className="hero-art"
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, scale: 0.92, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.15, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={moveArtwork}
      onPointerLeave={resetArtwork}
    >
      <motion.div className="hero-art__drift" style={{ y: reducedMotion ? 0 : drift }}>
        <motion.div
          className="hero-art__scene"
          style={{ rotateX: reducedMotion ? 0 : rotateX, rotateY: reducedMotion ? 0 : rotateY }}
        >
          <div className="hero-art__halo" aria-hidden="true" />
          <div className="hero-art__orbit hero-art__orbit--outer" aria-hidden="true"><i /><i /></div>
          <div className="hero-art__orbit hero-art__orbit--inner" aria-hidden="true"><i /></div>
          <div className="hero-art__disc" aria-hidden="true" />
          <div className="hero-art__medallion">
            <img
              src="/assets/lovepuppy-logo.png"
              alt="Golden retriever puppy within a gold heart and emerald DNA helix"
              width="768"
              height="768"
              fetchPriority="high"
            />
          </div>
          <div className="hero-art__molecule hero-art__molecule--one" aria-hidden="true"><i /><i /><i /></div>
          <div className="hero-art__molecule hero-art__molecule--two" aria-hidden="true"><i /><i /></div>
          <div className="hero-art__spark hero-art__spark--one" aria-hidden="true" />
          <div className="hero-art__spark hero-art__spark--two" aria-hidden="true" />
          <div className="hero-art__spark hero-art__spark--three" aria-hidden="true" />
        </motion.div>
        <span className="hero-art__caption">Thoughtfully created for dogs</span>
      </motion.div>
    </motion.div>
  );
}
