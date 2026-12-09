import { CREDENTIALS } from '@/lib/content';
import { Pic } from './Pic';
import { Kinetic } from './Kinetic';
import { Star } from './Star';

export function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-title">
      <div className="about-photo" data-reveal="img">
        <Pic name="about-portrait" alt="Black and white portrait of Uma Inder" sizes="(min-width: 1024px) 684px, 100vw" />
      </div>

      <div className="about-text">
        <Kinetic text="About Uma" className="h2" id="about-title" />
        <p data-reveal="up">
          Founding director of <span translate="no">S.A.T.Y.A.</span> education in the Synergistic Alignment of Tantra, Yoga &amp; Ayurveda.
        </p>
        <p data-reveal="up">
          Born in Kenya to a Hindu family of renowned freedom fighters, Uma entered seclusion at 20 for a 14-year
          apprenticeship with her Shaivite guru in his Bali hermitage.
        </p>
        <ul className="creds" data-reveal="stagger">
          {CREDENTIALS.map((c) => (
            <li key={c}>
              <Star />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>

      <figure className="verse on-dark">
        <Star className="verse-star" />
        <blockquote>
          <p className="verse-sa" lang="sa-Latn">
            satyameva jayate nānṛtaṃ satyena panthā vitato devayānaḥ
          </p>
          <p className="verse-en" data-reveal="up">
            “Truth alone wins, not falsehood. By truth the path of the gods is widened, on which the seers travel to the
            highest treasure of truth.”
          </p>
        </blockquote>
        <figcaption className="verse-src">Mundaka Upanishad</figcaption>
      </figure>
    </section>
  );
}
