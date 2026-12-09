'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { POSTS, VIDEOS } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';

const LIST = [VIDEOS.main, VIDEOS.side];

export function Media() {
  // Which video sits in the big player, and whether it has been started.
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // The poster button disappears when the player loads: hand keyboard focus to the player.
  useEffect(() => {
    if (playing) frame.current?.focus();
  }, [playing, current]);
  const main = LIST[current];
  const other = LIST[1 - current];
  const [p1, p2] = POSTS;

  return (
    <section id="media" className="media light" aria-labelledby="media-title">
      <div className="media-col videos">
        <div className="media-head">
          <Kinetic text="Watch & read" className="h2" id="media-title" />
          <p data-reveal="up">Talks, interviews and writing from Uma.</p>
        </div>

        <div className="video video-main" data-reveal="img">
          {playing ? (
            <iframe
              ref={frame}
              key={main.id}
              src={`https://www.youtube-nocookie.com/embed/${main.id}?autoplay=1&rel=0`}
              title={main.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Watch: ${main.title}`}>
              <Pic name={main.img} alt="" sizes="(min-width: 1024px) 58vw, 100vw" />
              <span className="video-label">
                <strong>{main.title}</strong>
                <span>{main.note}</span>
                <br />
                <span className="watch">Watch the video</span>
              </span>
            </button>
          )}
        </div>

        <button
          type="button"
          className="video-row on-dark"
          onClick={() => {
            setCurrent(1 - current);
            setPlaying(true);
          }}
          aria-label={`Watch: ${other.title}`}
        >
          <span className="vr-thumb">
            <AnimatePresence initial={false} mode="popLayout">
              <m.span
                key={other.id}
                style={{ position: 'absolute', inset: 0 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Pic name={other.img} alt="" sizes="(min-width: 1024px) 20vw, 40vw" />
              </m.span>
            </AnimatePresence>
          </span>
          <span className="vr-copy">
            <strong>{other.title}</strong>
            <span>{other.note}</span>
            <span className="text-link">
              Watch <span className="arrow" aria-hidden="true">→</span>
            </span>
          </span>
        </button>
      </div>

      <div className="media-col journal">
        <div className="post-img" data-reveal="img">
          <Pic name={p1.img!} alt="Hands holding a lit oil lamp" sizes="(min-width: 1024px) 760px, 100vw" />
        </div>
        <article className="post">
          <h3>{p1.title}</h3>
          <time dateTime={p1.iso}>{p1.date}</time>
          <p>{p1.text}</p>
        </article>
        <article className="post dark">
          <h3>{p2.title}</h3>
          <time dateTime={p2.iso}>{p2.date}</time>
          <p>{p2.text}</p>
        </article>
      </div>
    </section>
  );
}
