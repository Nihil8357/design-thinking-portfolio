import Hero from '@/components/Hero';
import About from '@/components/About';
import Expertise from '@/components/Expertise';
import Impact from '@/components/Impact';
import Research from '@/components/Research';
import Workshops from '@/components/Workshops';
import Insights from '@/components/Insights';
import Mentorship from '@/components/Mentorship';
import Contact from '@/components/Contact';
import ScrollReveal from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Hero />
      <About />
      <Expertise />
      <Impact />
      <Research />
      <Workshops />
      <Mentorship />
      <Insights />
      <Contact />
    </>
  );
}
