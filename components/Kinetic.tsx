import { createElement } from 'react';

type Props = { as?: 'h1' | 'h2' | 'h3'; text: string; className?: string; id?: string };

/**
 * Heading split into words and letters for the letter-rise animation.
 * Assistive tech and translation tools read the real text in the visually hidden span;
 * the animated letters are hidden from them. Each letter carries --i for CSS stagger.
 */
export function Kinetic({ as = 'h2', text, className, id }: Props) {
  let n = 0;
  const words = text.split(' ');
  return createElement(
    as,
    { className, id, 'data-kinetic': '' },
    <span className="sr-only">{text}</span>,
    <span aria-hidden="true">
      {words.map((w, wi) => (
        <span key={wi}>
          <span className="k-word">
            {[...w].map((c, ci) => (
              <span key={ci} className="k-char" style={{ '--i': n++ } as React.CSSProperties}>
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </span>,
  );
}
