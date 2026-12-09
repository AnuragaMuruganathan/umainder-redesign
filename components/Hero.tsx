'use client';

import { useEffect, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { HERO_SLIDES } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';
import { Star } from './Star';
import { isModified, scrollToSection } from './Header';

const INTERVAL = 6500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(true);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Only cycle while the hero is on screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Slow crossfade between Uma's portraits. No controls, no counters, stops for reduced motion.
  useEffect(() => {
    if (reduce || !inView) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % HERO_SLIDES.length);
    }, INTERVAL);
    return () => window.clearInterval(t);
  }, [reduce, inView]);

  return (
    <section id="home" ref={ref} className="hero on-dark" aria-label="Welcome">
      <div className="hero-media">
        {HERO_SLIDES.map((s, i) => {
          const on = i === index;
          return (
            <m.div
              key={s.img}
              className="hero-slide"
              aria-hidden={!on}
              initial={false}
              animate={{ opacity: on ? 1 : 0, scale: on && !reduce ? 1 : 1.06 }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: on ? INTERVAL / 1000 + 1.6 : 1.6, ease: 'linear' },
              }}
              style={{ zIndex: on ? 1 : 0 }}
            >
              <Pic
                name={s.img}
                alt={s.alt}
                sizes="(min-width: 1024px) 941px, 100vw"
                priority={i === 0}
                style={{ objectPosition: s.pos }}
              />
            </m.div>
          );
        })}
      </div>

      <div className="hero-copy">
        <Star className="hero-star intro" />
        <Kinetic as="h1" text="Namaste" className="hero-title" />
        <p className="hero-lead intro" style={{ '--d': '0.55s' } as React.CSSProperties}>
          The god in me sees the god in you. I honor and respect you.
        </p>
        <p className="hero-sub intro" style={{ '--d': '0.65s' } as React.CSSProperties}>
          Kundalini Tantra Yoga education and Ayurveda consultations with Uma Inder.
        </p>
        <div className="hero-actions intro" style={{ '--d': '0.75s' } as React.CSSProperties}>
          <a
            className="btn btn-primary"
            href="#offerings"
            onClick={(e) => {
              if (isModified(e)) return;
              e.preventDefault();
              scrollToSection('offerings');
            }}
          >
            Explore offerings <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a
            className="btn btn-ghost"
            href="#contact"
            onClick={(e) => {
              if (isModified(e)) return;
              e.preventDefault();
              scrollToSection('contact');
            }}
          >
            Ask Uma
          </a>
        </div>
      </div>
    </section>
  );
}
