'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { TESTIMONIES } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';

const INTERVAL = 8000;

export function Testimony() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const n = TESTIMONIES.length;
  const step = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n]);

  // Rotates on its own; hovering or focusing the quotes holds it. No pause button, no counter.
  useEffect(() => {
    if (reduce || held) return;
    const t = window.setInterval(() => !document.hidden && step(1), INTERVAL);
    return () => window.clearInterval(t);
  }, [reduce, held, step]);

  return (
    <section id="testimony" className="testimony on-dark" aria-labelledby="t-title">
      <div className="t-photo" data-reveal="img">
        <Pic name="class" alt="Students seated in a circle during one of Uma's classes" sizes="100vw" />
      </div>

      <div
        className="t-body"
        ref={box}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={(e) => !box.current?.contains(e.relatedTarget as Node) && setHeld(false)}
      >
        <div className="t-head">
          <Kinetic text="Testimony" className="h2" id="t-title" />
          <div className="t-arrows">
            <button type="button" className="t-arrow" aria-label="Previous testimony" onClick={() => step(-1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <button type="button" className="t-arrow" aria-label="Next testimony" onClick={() => step(1)}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </div>

        {/* All quotes share one grid cell, so the box is as tall as the longest and never jumps. */}
        <div className="t-stack" aria-live={held ? 'polite' : 'off'}>
          {TESTIMONIES.map((t, i) => {
            const on = i === index;
            return (
              <m.figure
                key={t.name}
                aria-hidden={!on}
                initial={false}
                animate={{ opacity: on ? 1 : 0, y: on || reduce ? 0 : 14 }}
                transition={{ duration: on ? 0.8 : 0.35, delay: on ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: on ? 'auto' : 'none' }}
              >
                <blockquote className="t-quote">{t.quote}</blockquote>
                <figcaption>
                  <span className="t-name">{t.name}</span>
                  <span className="t-role">, {t.role}</span>
                </figcaption>
              </m.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
