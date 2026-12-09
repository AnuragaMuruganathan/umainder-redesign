# Uma Inder: website redesign

Single-page Next.js site for Uma Inder (Kundalini Tantra Yoga education & Ayurveda consultations).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Images

Web images in `public/img/` are pre-sized WebP files generated from the original site assets:

```bash
node scripts/optimize-images.mjs   # reads assets-original/ (not committed), writes public/img + lib/images.ts
```

`next.config.ts` sets `images.unoptimized: true`, so the Vercel Image Optimization quota is not used.
Responsive delivery comes from the `srcSet`/`sizes` in `components/Pic.tsx`.

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger), Framer Motion (LazyMotion).
Font: Caudex (the logo typeface), loaded with `next/font`.
