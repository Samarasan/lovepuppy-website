import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Dna, FlaskConical, Heart, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PageId } from '../content/lovepuppy';

const actions = [
  { page: 'home', label: 'Home', icon: Heart },
  { page: 'gut-test', label: 'Gut test', icon: FlaskConical },
  { page: 'science', label: 'Science', icon: Dna },
  { page: 'contact', label: 'Contact', icon: MessageCircle },
];

export function FloatingActionBar({ active }: { active: PageId | null }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const handlePointerDown = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  return (
    <nav ref={containerRef} className="floating-actions" aria-label="Quick links">
      <button
        ref={buttonRef}
        className="floating-actions__paw"
        type="button"
        aria-label={open ? 'Close quick links' : 'Open quick links'}
        aria-expanded={open}
        aria-controls={open ? 'floating-action-links' : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <radialGradient id="paw-fur" cx="38%" cy="28%" r="75%">
              <stop offset="0" stopColor="#f3eadc" />
              <stop offset=".58" stopColor="#e5c494" />
              <stop offset="1" stopColor="#ca8c44" />
            </radialGradient>
          </defs>
          <g fill="url(#paw-fur)">
            <path d="M16 53 12 50l2-4-3-4 3-2-1-5 4 1 1-5 4 2 3-4 2 4 4-1v5l3 2-2 5 1 4-4 1-1 4-4-1-3 3-2-3Z" />
            <path d="M32 43 29 40l2-4-2-4 3-2-1-5 4 1 2-5 3 3 4-3 1 4 5 1-2 4 3 3-3 3 1 4-4 1-2 4-4-2-3 2-2-3Z" />
            <path d="M54 43 51 40l1-4-3-3 3-3-2-4 5-1 1-4 4 3 3-3 2 5 4-1-1 5 3 2-2 4 2 4-3 3-2-1-3 2-4-2-2 3Z" />
            <path d="M80 53 77 52l-3 3-2-3-4 1-1-4-4-1 1-4-2-5 3-2v-5l4 1 2-4 3 4 4-2 1 5 4-1-1 5 3 2-3 4 2 4Z" />
            <path d="M23 70c-2-4-1-10 3-13l-1-4 5 1 1-4 5 1 3-4 4 2 4-3 4 3 4-3 4 3 4-2 3 4 5-1 1 4 5-1-1 4c4 3 5 9 3 13l-3 2v4l-5-1-2 4-5-2-3 4-5-2-5 3-5-3-5 2-3-4-5 2-2-4-5 1v-4Z" />
          </g>
          <g className="floating-actions__fur" fill="none" stroke="#fffefa" strokeLinecap="round">
            <path d="m22 38 6 4m-2-12 5 7m6-12 3 7m9-8 1 7m9-6-2 7m12-3-5 7m12 0-5 5M21 54l7 1m-4 10 6-2m4 10 5-5m12 8v-6m11 5-4-6m13 1-5-5m13-5-7-2" />
            <path d="m32 42 3 3m29-4-3 4M30 58l4-1m34 0-4-1M41 74l3-4m17 3-3-4" />
          </g>
          <g fill="#0d4a2e">
            <ellipse cx="22" cy="42" rx="5" ry="7" transform="rotate(-23 22 42)" />
            <ellipse cx="40" cy="33" rx="5" ry="7" transform="rotate(-10 40 33)" />
            <ellipse cx="60" cy="33" rx="5" ry="7" transform="rotate(10 60 33)" />
            <ellipse cx="78" cy="42" rx="5" ry="7" transform="rotate(23 78 42)" />
            <path d="M35 65c1-8 8-14 15-14s14 6 15 14c1 6-4 9-9 7-4-2-8-2-12 0-5 2-10-1-9-7Z" />
          </g>
          <path d="M41 63c1-4 4-7 7-8" fill="none" stroke="#e7eee8" strokeLinecap="round" opacity=".35" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="floating-action-links"
            className="floating-actions__panel"
            initial={reducedMotion ? false : { opacity: 0, x: 12, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: 8, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="floating-actions__heading">EXPLORE LOVEPUPPY</span>
            {actions.map(({ page, label, icon: Icon }) => (
              <Link
                key={page}
                className={`floating-actions__link${active === page ? ' is-active' : ''}`}
                to={`/#${page}`}
                aria-current={active === page ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
