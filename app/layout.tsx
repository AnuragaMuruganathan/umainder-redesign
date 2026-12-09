import type { Metadata, Viewport } from 'next';
import { Caudex } from 'next/font/google';
import './globals.css';

// Caudex is the face of the UMA logo and of the original site's headings: used for everything.
const caudex = Caudex({
  weight: ['400'],
  style: ['normal', 'italic'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-caudex',
});

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: 'Uma Inder | Kundalini Tantra Yoga Education & Ayurveda Consultations',
  description:
    'Uma Inder is the founding director of S.A.T.Y.A. education in the Synergistic Alignment of Tantra, Yoga & Ayurveda, teaching Laya Yoga and Kundalini Tantra Yoga for more than 30 years.',
  openGraph: {
    title: 'Uma Inder | Kundalini Tantra Yoga & Ayurveda',
    description: 'Kundalini Tantra Yoga education and Ayurveda consultations with Uma Inder, Ubud, Bali.',
    images: ['/img/hero-meditation-941.webp'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#f6f1ec',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={caudex.variable}>
      <body>{children}</body>
    </html>
  );
}
