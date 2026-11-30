import { useEffect, useRef, type PointerEvent } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

type Organism = {
  type: 'rod' | 'sphere' | 'chain' | 'spiral';
  x: number;
  y: number;
  scale: number;
  rotate: number;
  tone: 'gold' | 'green' | 'cream';
};

const organisms: Organism[] = [
  { type: 'rod', x: 62, y: 80, scale: 0.68, rotate: 28, tone: 'gold' },
  { type: 'sphere', x: 139, y: 92, scale: 0.7, rotate: 0, tone: 'cream' },
  { type: 'chain', x: 237, y: 54, scale: 0.7, rotate: -22, tone: 'green' },
  { type: 'rod', x: 365, y: 83, scale: 0.9, rotate: -32, tone: 'green' },
  { type: 'spiral', x: 410, y: 140, scale: 0.72, rotate: 28, tone: 'gold' },
  { type: 'sphere', x: 83, y: 200, scale: 1.15, rotate: 0, tone: 'green' },
  { type: 'rod', x: 180, y: 165, scale: 1.15, rotate: 44, tone: 'gold' },
  { type: 'chain', x: 286, y: 155, scale: 0.85, rotate: 20, tone: 'cream' },
  { type: 'sphere', x: 368, y: 230, scale: 0.62, rotate: 0, tone: 'gold' },
  { type: 'spiral', x: 264, y: 255, scale: 1.25, rotate: -38, tone: 'green' },
  { type: 'rod', x: 426, y: 303, scale: 0.75, rotate: 45, tone: 'cream' },
  { type: 'chain', x: 80, y: 335, scale: 1, rotate: 35, tone: 'gold' },
  { type: 'spiral', x: 152, y: 294, scale: 0.78, rotate: 14, tone: 'cream' },
  { type: 'sphere', x: 205, y: 359, scale: 1, rotate: 0, tone: 'green' },
  { type: 'rod', x: 315, y: 349, scale: 1, rotate: -46, tone: 'gold' },
  { type: 'chain', x: 390, y: 408, scale: 0.8, rotate: 30, tone: 'green' },
  { type: 'sphere', x: 107, y: 418, scale: 0.55, rotate: 0, tone: 'cream' },
  { type: 'spiral', x: 268, y: 425, scale: 0.8, rotate: 12, tone: 'gold' },
];

export type MicrobiomeZoom = 0 | 1 | 2;

const zoomScales = [0.78, 1, 1.32] as const;

export function MicrobiomeScene({ zoom }: { zoom: MicrobiomeZoom }) {
  const ref = useRef<HTMLDivElement>(null);
  const organismRefs = useRef<(SVGGElement | null)[]>([]);
  const frame = useRef<number | null>(null);
  const inView = useInView(ref, { margin: '100px 0px' });
  const reducedMotion = useReducedMotion();

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  useEffect(() => {
    if (!reducedMotion) return;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    organismRefs.current.forEach((element) => {
      if (element) element.style.transform = '';
    });
  }, [reducedMotion]);

  const resetPointer = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    organismRefs.current.forEach((element) => {
      if (element) element.style.transform = '';
    });
  };

  const moveOrganisms = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse') return;
    const { clientX, clientY } = event;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      frame.current = null;
      organismRefs.current.forEach((element) => {
        const parent = element?.parentNode;
        const matrix = parent instanceof SVGGraphicsElement ? parent.getScreenCTM() : null;
        if (!element || !matrix) return;
        const dx = matrix.e - clientX;
        const dy = matrix.f - clientY;
        const distance = Math.hypot(dx, dy);
        const force = Math.max(0, 1 - distance / 140) * 22;
        if (force === 0 || distance === 0) {
          element.style.transform = '';
          return;
        }
        const inverse = matrix.inverse();
        const x = dx / distance * force;
        const y = dy / distance * force;
        element.style.transform = `translate(${inverse.a * x + inverse.c * y}px, ${inverse.b * x + inverse.d * y}px)`;
      });
    });
  };

  return (
    <div className="micro-scene-frame">
    <div
      ref={ref}
      className={`micro-scene${inView && !reducedMotion ? ' micro-scene--active' : ''}`}
      onPointerMove={moveOrganisms}
      onPointerLeave={resetPointer}
    >
      <svg
        className="micro-scene__svg"
        viewBox="0 0 480 480"
        role="img"
        aria-label="Decorative illustration of differently shaped microorganisms in a microscopic environment"
      >
        <defs>
          <radialGradient id="micro-green" cx="30%" cy="25%">
            <stop offset="0" stopColor="#e7eee8" />
            <stop offset="0.35" stopColor="#62c5a5" />
            <stop offset="1" stopColor="#0d4a2e" />
          </radialGradient>
          <radialGradient id="micro-gold" cx="30%" cy="25%">
            <stop offset="0" stopColor="#fffefa" />
            <stop offset="0.35" stopColor="#e5c494" />
            <stop offset="1" stopColor="#ca8c44" />
          </radialGradient>
          <radialGradient id="micro-cream" cx="30%" cy="25%">
            <stop offset="0" stopColor="#fffefa" />
            <stop offset="0.55" stopColor="#e7eee8" />
            <stop offset="1" stopColor="#9bad9e" />
          </radialGradient>
        </defs>
        <g className="micro-scene__background" aria-hidden="true">
          <ellipse cx="105" cy="115" rx="32" ry="22" />
          <ellipse cx="350" cy="305" rx="42" ry="28" />
          <ellipse cx="175" cy="390" rx="26" ry="18" />
          <circle cx="66" cy="138" r="3" /><circle cx="349" cy="129" r="2" />
          <circle cx="150" cy="231" r="2" /><circle cx="381" cy="339" r="3" />
          <circle cx="238" cy="324" r="2" /><circle cx="334" cy="439" r="2" />
          <circle cx="210" cy="105" r="2" /><circle cx="307" cy="224" r="3" />
          <circle cx="118" cy="310" r="2" /><circle cx="405" cy="200" r="2" />
        </g>
        <motion.g
          className="micro-scene__zoom"
          initial={false}
          animate={{ scale: zoomScales[zoom] }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '240px 240px' }}
          aria-hidden="true"
        >
          {organisms.map((organism, index) => (
            <g
              key={`${organism.x}-${organism.y}`}
              transform={`translate(${organism.x} ${organism.y}) rotate(${organism.rotate}) scale(${organism.scale})`}
            >
              <g ref={(element) => { organismRefs.current[index] = element; }} className="micro-scene__interaction">
              <g className={`micro-scene__organism micro-scene__organism--${index % 4}`}>
                {organism.type === 'rod' && (
                  <>
                    <rect x="-32" y="-13" width="64" height="26" rx="13" fill={`url(#micro-${organism.tone})`} />
                    <path d="M-20 -7h28" className="micro-scene__shine" />
                    <path d="M-24 1c9 5 17 5 25 3" className="micro-scene__detail" />
                  </>
                )}
                {organism.type === 'sphere' && (
                  <>
                    <circle r="23" className="micro-scene__membrane" />
                    <circle r="17" fill={`url(#micro-${organism.tone})`} />
                    <circle cx="-6" cy="-6" r="5" className="micro-scene__glint" />
                    <circle cx="5" cy="6" r="4" className="micro-scene__detail-fill" />
                  </>
                )}
                {organism.type === 'chain' && (
                  <>
                    {[-21, -7, 7, 21].map((x) => (
                      <circle key={x} cx={x} cy={x === -7 || x === 7 ? -3 : 1} r="9" fill={`url(#micro-${organism.tone})`} />
                    ))}
                    <path d="M-24 -3h34" className="micro-scene__shine" />
                  </>
                )}
                {organism.type === 'spiral' && (
                  <>
                    <path d="M-32 10c8 0 8-20 16-20s8 20 16 20 8-20 16-20 8 20 16 20" className={`micro-scene__spiral micro-scene__spiral--${organism.tone}`} />
                    <path d="M-30 6c7 0 7-16 14-16s7 16 14 16" className="micro-scene__shine" />
                  </>
                )}
              </g>
              </g>
            </g>
          ))}
        </motion.g>
      </svg>
    </div>
    <p className="micro-scene__caption">Decorative illustration. These shapes do not represent real test results.</p>
    </div>
  );
}
