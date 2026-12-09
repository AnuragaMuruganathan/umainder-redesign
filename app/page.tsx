import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Offerings } from '@/components/Offerings';
import { Press } from '@/components/Press';
import { Testimony } from '@/components/Testimony';
import { Media } from '@/components/Media';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { MotionRoot } from '@/components/MotionRoot';

export default function Home() {
  return (
    <MotionRoot>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Offerings />
        <Press />
        <Testimony />
        <Media />
        <Contact />
      </main>
      <Footer />
    </MotionRoot>
  );
}
