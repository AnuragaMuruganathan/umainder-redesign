'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { EMAIL, GRATITUDE, NAV } from '@/lib/content';
import { isModified, scrollToSection } from './Header';

export function Footer() {
  const ref = useRef<HTMLElement>(null);

  // The last section is one screen minus this footer, so keep --footer-h equal to the real height.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty('--footer-h', `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (e: React.MouseEvent, id: string) => {
    if (isModified(e)) return;
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer ref={ref} className="site-footer">
      <div className="f-top">
        <a className="brand" href="#home" onClick={(e) => go(e, 'home')} aria-label="Uma Inder, back to top">
          <Image src="/img/logo.png" alt="UMA" width={319} height={100} />
        </a>
        <nav className="f-links" aria-label="Footer">
          {[...NAV, { id: 'contact', label: 'Contact' }].map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="f-mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>
      <p className="f-thanks">
        With gratitude:{' '}
        {GRATITUDE.map((g, i) => (
          <span key={g.name}>
            {g.lead}~ <b>{g.name}</b>
            {i < GRATITUDE.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>
      <div className="f-bottom">
        <span>All quotations remain the intellectual property of their respective originators.</span>
        <span>© Uma Inder. All rights reserved.</span>
      </div>
    </footer>
  );
}
