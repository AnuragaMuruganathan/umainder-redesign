'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { LazyMotion, domAnimation } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One place for scroll-triggered motion. Everything plays once, animates only
 * transform / opacity / clip-path, and stays inside its own section (sections clip).
 * No pins, no parallax that moves content across sections.
 *   [data-kinetic]          letters rise inside their word box
 *   [data-reveal="up"]      fade + short rise
 *   [data-reveal="img"]     clip reveal from the bottom, inner image settles from 1.08
 *   [data-reveal="stagger"] direct children rise one after another
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const once = (el: Element) => ({ trigger: el, start: 'top 90%', once: true });

        // The hero intro is plain CSS (globals.css, .hero .k-char / .intro) so it runs from the
        // first paint with no flash at hydration. GSAP handles everything below the fold.
        gsap.utils.toArray<HTMLElement>('[data-kinetic]').forEach((h) => {
          if (h.closest('#home')) return;
          gsap.from(h.querySelectorAll('.k-char'), {
            yPercent: 115,
            duration: 1.05,
            ease: 'expo.out',
            stagger: { each: 0.028 },
            scrollTrigger: once(h),
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
          gsap.from(el, {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            ease: 'power3.out',
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: once(el),
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
          gsap.from(el.children, {
            y: 22,
            autoAlpha: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: once(el),
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="img"]').forEach((el) => {
          const tl = gsap.timeline({ scrollTrigger: once(el) });
          tl.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' });
          const img = el.querySelector('img');
          if (img) tl.from(img, { scale: 1.1, duration: 1.6, ease: 'expo.out' }, 0.15);
        });
      });

      // Positions depend on the web font and image sizes.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoad);
      return () => {
        window.removeEventListener('load', onLoad);
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={root}>{children}</div>
    </LazyMotion>
  );
}
