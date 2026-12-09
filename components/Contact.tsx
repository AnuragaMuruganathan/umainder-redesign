'use client';

import { useState } from 'react';
import { EMAIL } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';

/** No backend: the form writes the message into the visitor's email app, addressed to Uma. */
export function Contact() {
  const [status, setStatus] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const name = `${d.get('first') ?? ''} ${d.get('last') ?? ''}`.trim();
    const body = [d.get('message'), '', name, d.get('email'), d.get('phone')].filter((v) => v !== null).join('\n');
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Message from ${name}`)}&body=${encodeURIComponent(body)}`;
    setStatus(`Opening your email app with the message ready to send… If nothing opens, write to ${EMAIL}.`);
  };

  return (
    <section id="contact" className="contact on-dark" aria-labelledby="contact-title">
      <div className="c-photo" data-reveal="img">
        <Pic
          name="temple-uma"
          desktop="temple-uma-portrait"
          alt="Uma Inder resting against a temple pillar"
          sizes="160vw"
        />
      </div>

      <div className="c-body">
        <div className="c-info">
          <Kinetic text="Ask Uma" className="h2" id="contact-title" />
          <p data-reveal="up">For consultations, counsel, retreats and training, write to Uma directly.</p>
          <div data-reveal="up">
            <a className="mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <span className="place">Ubud, Bali</span>
          </div>
        </div>

        <form className="form" onSubmit={onSubmit} data-reveal="up">
          <div className="field">
            <label htmlFor="f-first">First name</label>
            <input id="f-first" name="first" autoComplete="given-name" required />
          </div>
          <div className="field">
            <label htmlFor="f-last">Last name</label>
            <input id="f-last" name="last" autoComplete="family-name" />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input id="f-email" name="email" type="email" autoComplete="email" spellCheck={false} required />
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone</label>
            <input id="f-phone" name="phone" type="tel" autoComplete="tel" />
          </div>
          <div className="field full">
            <label htmlFor="f-msg">Message</label>
            <textarea id="f-msg" name="message" required />
          </div>
          <div className="form-foot full">
            <button type="submit" className="btn btn-primary">
              Send by email <span className="arrow" aria-hidden="true">→</span>
            </button>
            <span className="form-status" role="status">
              {status}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
