import { useRef, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

type SequenceNumberProps = {
  children: ReactNode;
  className?: string;
  decorative?: boolean;
};

export function SequenceNumber({ children, className = '', decorative = false }: SequenceNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const reducedMotion = useReducedMotion();

  return (
    <span
      ref={ref}
      className={`sequence-number ${className}${inView ? ' sequence-number--visible' : ''}${inView && !reducedMotion ? ' sequence-number--flowing' : ''}`}
      aria-hidden={decorative || undefined}
    >
      <span className="sequence-number__value">{children}</span>
      <svg className="sequence-number__helix" viewBox="0 0 56 14" fill="none" aria-hidden="true">
        <path className="sequence-number__strand" d="M0 7Q7-3 14 7T28 7T42 7T56 7" />
        <path className="sequence-number__strand sequence-number__strand--back" d="M0 7Q7 17 14 7T28 7T42 7T56 7" />
        <path className="sequence-number__rungs" d="M7 3v8m14-8v8m14-8v8m14-8v8" />
        <path className="sequence-number__flow" d="M0 7Q7-3 14 7T28 7T42 7T56 7" />
      </svg>
    </span>
  );
}
