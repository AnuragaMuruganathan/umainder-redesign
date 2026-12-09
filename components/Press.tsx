import { PRESS, PRESS_FEATURE } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';

function PressCard({ p, hidden }: { p: (typeof PRESS)[number]; hidden?: boolean }) {
  return (
    <li className="press-card" aria-hidden={hidden || undefined}>
      <div className="pc-img">
        <Pic name={p.img} alt={hidden ? '' : `${p.title}, ${p.source}`} sizes="360px" />
      </div>
      <div className="pc-cap">
        <div className="pc-title">{p.title}</div>
        <div className="pc-src">{p.source}</div>
      </div>
    </li>
  );
}

export function Press() {
  const f = PRESS_FEATURE;
  return (
    <section id="press" className="press light" aria-labelledby="press-title">
      <div className="press-top">
        <div className="press-feature" data-reveal="img">
          <Pic name={f.img} alt="Uma Inder photographed for Death is a Teacher" sizes="(min-width: 1024px) 800px, 100vw" />
        </div>
        <div className="press-copy">
          <Kinetic text="Press on Uma" className="h2" id="press-title" />
          <h3 data-reveal="up">{f.title}</h3>
          <p className="press-src" data-reveal="up">
            {f.source}
          </p>
          <blockquote className="press-quote" data-reveal="up">
            {f.quote}
          </blockquote>
        </div>
      </div>

      {/* Moving strip of the other features. The set is repeated once so the loop is seamless. */}
      {/* Focusable so a tap or Tab holds the strip still (it pauses on hover and focus). */}
      <div className="press-strip" tabIndex={0} role="region" aria-label="More press features. Focus to hold still.">
        <ul className="press-track">
          {PRESS.map((p) => (
            <PressCard key={p.img} p={p} />
          ))}
          {PRESS.map((p) => (
            <PressCard key={`${p.img}-dup`} p={p} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}
