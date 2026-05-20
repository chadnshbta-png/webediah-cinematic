import CinematicIntro   from '@/sections/CinematicIntro';
import Hero             from '@/sections/Hero';
import About            from '@/sections/About';
import Services         from '@/sections/Services';
import Process          from '@/sections/Process';
import Partners         from '@/sections/Partners';
import ImpactShowcase   from '@/sections/ImpactShowcase';
import Pricing          from '@/sections/Pricing';
import Contact          from '@/sections/Contact';
import Footer           from '@/sections/Footer';

export default function Home() {
  return (
    <>
      <CinematicIntro />
      <Hero />
      <About />
      <Services />
      <Process />
      <Partners />
      <ImpactShowcase />
      <Pricing />
      <Contact />
      <Footer />
    </>
  );
}
