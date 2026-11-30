import type { Variants } from 'framer-motion';

export const motionTokens = {
  duration: 0.72,
  stagger: 0.08,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

export type RevealDirection = 'up' | 'left' | 'right' | 'open';

type RevealOptions = {
  delay: number;
  direction: RevealDirection;
};

export const reveal: Variants = {
  hidden: ({ direction }: RevealOptions) => ({
    opacity: 0,
    x: direction === 'left' ? -44 : direction === 'right' ? 44 : 0,
    y: direction === 'up' ? 28 : 0,
    scale: direction === 'open' ? 0.94 : 1,
  }),
  visible: ({ delay }: RevealOptions) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: { duration: motionTokens.duration, ease: motionTokens.ease, delay },
  }),
};

export const revealFromLeft: Variants = {
  hidden: { opacity: 0, x: -18 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: motionTokens.duration, ease: motionTokens.ease },
  },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: motionTokens.stagger },
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: motionTokens.ease },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.22, ease: 'easeInOut' },
  },
};

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
