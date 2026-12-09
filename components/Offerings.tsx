'use client';

import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { EMAIL, OFFERINGS } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';
import { Star } from './Star';

export function Offerings() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const o = OFFERINGS[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const last = OFFERINGS.length - 1;
    const next =
      e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? last : null;
    if (next === null) return;
    e.preventDefault();
    const n = (next + OFFERINGS.length) % OFFERINGS.length;
    setActive(n);
    document.getElementById(`off-tab-${OFFERINGS[n].id}`)?.focus();
  };

  return (
    <section id="offerings" className="offerings on-dark" aria-labelledby="off-title">
      <div className="offerings-bg" aria-hidden="true">
        <Pic name="temple" alt="" sizes="(min-width: 1024px) 100vw, 1600px" />
      </div>

      <div className="off-list">
        <Kinetic text="Offerings" className="h2" id="off-title" />
        <div className="off-tabs" role="tablist" aria-orientation="vertical" aria-label="Offerings" data-reveal="stagger">
          {OFFERINGS.map((item, i) => (
            <button
              key={item.id}
              id={`off-tab-${item.id}`}
              type="button"
              role="tab"
              className="off-tab"
              aria-selected={i === active}
              aria-controls="off-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
              onFocus={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              <span className="label">{item.title}</span>
              <Star />
            </button>
          ))}
        </div>
      </div>

      <div className="off-panel" id="off-panel" role="tabpanel" aria-labelledby={`off-tab-${o.id}`}>
        <div className="off-img" data-reveal="img">
          <AnimatePresence initial={false}>
            <m.div
              key={o.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Pic name={o.img} alt={o.alt} sizes="(min-width: 1024px) 38vw, 100vw" />
            </m.div>
          </AnimatePresence>
        </div>
        {/* Every description shares one grid cell: the block keeps the height of the longest. */}
        <div className="off-copy">
          {OFFERINGS.map((item, i) => {
            const on = i === active;
            return (
              <m.div
                key={item.id}
                aria-hidden={!on}
                initial={false}
                animate={{ opacity: on ? 1 : 0, y: on || reduce ? 0 : 8 }}
                transition={{ duration: on ? 0.45 : 0.2, delay: on ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                style={{ pointerEvents: on ? 'auto' : 'none' }}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a
                  className="text-link"
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(item.title)}`}
                  tabIndex={on ? 0 : -1}
                >
                  Enquire with Uma <span className="arrow" aria-hidden="true">→</span>
                </a>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
