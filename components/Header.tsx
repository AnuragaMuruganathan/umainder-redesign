'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { EMAIL, NAV } from '@/lib/content';

const IDS = ['home', ...NAV.map((n) => n.id), 'contact'];

/** True when the click should be left to the browser (new tab, new window, download). */
export const isModified = (e: React.MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

/**
 * Scroll so the section's top sits exactly under the sticky header, and move keyboard
 * focus to it so the next Tab continues inside that section.
 */
export function scrollToSection(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return;
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
  const headerH = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0;
  const target = () => (id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY - headerH);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start = target();
  history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`);
  if (Math.abs(window.scrollY - start) < 1) return;
  window.scrollTo({ top: start, behavior: smooth && !reduce ? 'smooth' : 'auto' });
  // If anything above moved while scrolling (late image, font swap), settle on the exact spot once.
  let done = false;
  const settle = () => {
    if (done) return;
    done = true;
    window.removeEventListener('scrollend', settle);
    const t = target();
    if (Math.abs(window.scrollY - t) > 1) window.scrollTo({ top: t, behavior: 'auto' });
  };
  window.addEventListener('scrollend', settle);
  window.setTimeout(settle, 1500);
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const reduce = useReducedMotion();
  const menuBtn = useRef<HTMLButtonElement>(null);
  const navigating = useRef(false);
  const wasOpen = useRef(false);

  // Highlight the section that crosses the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    // While the menu covers the page, the page behind it is out of reach for Tab and screen readers.
    document.querySelectorAll<HTMLElement>('main, .site-footer, .skip-link').forEach((el) => (el.inert = open));
    if (open) {
      wasOpen.current = true;
      document.querySelector<HTMLElement>('#mobile-menu a')?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      // Closed with Escape or the button: give focus back to the button. A link click moves it to its section.
      if (!navigating.current) menuBtn.current?.focus();
      navigating.current = false;
    }
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (isModified(e)) return;
    e.preventDefault();
    navigating.current = true;
    setOpen(false);
    document.body.classList.remove('menu-open');
    document.querySelectorAll<HTMLElement>('main, .site-footer, .skip-link').forEach((el) => (el.inert = false));
    // Wait one frame so the menu is gone and the page can scroll again.
    requestAnimationFrame(() => scrollToSection(id));
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#home" onClick={(e) => go(e, 'home')} aria-label="Uma Inder, back to top">
          <Image src="/img/logo.png" alt="UMA" width={319} height={100} priority />
        </a>

        <nav className="nav" aria-label="Main">
          <ul className="nav-list">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  className="nav-link"
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  onClick={(e) => go(e, n.id)}
                >
                  <span className="nav-mark" aria-hidden="true" />
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-primary header-cta" href="#contact" onClick={(e) => go(e, 'contact')}>
            Ask Uma
          </a>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            className="mobile-menu"
            aria-label="Main"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {[...NAV, { id: 'contact', label: 'Contact' }].map((n, i) => (
              <m.a
                key={n.id}
                className="m-link"
                href={`#${n.id}`}
                aria-current={active === n.id ? 'true' : undefined}
                onClick={(e) => go(e, n.id)}
                initial={reduce ? false : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i + 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {n.label}
              </m.a>
            ))}
            <a className="btn btn-primary" href="#contact" onClick={(e) => go(e, 'contact')}>
              Ask Uma
            </a>
            <div className="m-foot">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <span>Ubud, Bali</span>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </>
  );
}
