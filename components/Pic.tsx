/* eslint-disable @next/next/no-img-element -- pre-sized WebP variants with our own srcSet; images.unoptimized is on */
import { IMG, type ImgName } from '@/lib/images';

type Props = {
  name: ImgName;
  alt: string;
  sizes: string;
  /** Optional art-directed crop used from 1024px up (same framing, cropped to what is visible). */
  desktop?: ImgName;
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/** Responsive <img> from the generated manifest: real width/height (no CLS), srcSet, lazy below the fold. */
export function Pic({ name, alt, sizes, desktop, priority, className, style }: Props) {
  const i = IMG[name];
  const img = (
    <img
      src={i.src}
      srcSet={i.srcSet}
      sizes={sizes}
      width={i.width}
      height={i.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
  if (!desktop) return img;
  const d = IMG[desktop];
  return (
    <picture>
      <source media="(min-width: 1024px)" srcSet={d.srcSet} sizes={`${d.width}px`} width={d.width} height={d.height} />
      {img}
    </picture>
  );
}
