import { Hero } from '../sections/Hero';
import { LearnedAt } from '../sections/LearnedAt';
import { Projects } from '../sections/Projects';
import { Build } from '../sections/Build';
import { Facts } from '../sections/Facts';
import { Process } from '../sections/Process';
import { About } from '../sections/About';
import { Story } from '../sections/Story';
import { Beyond } from '../sections/Beyond';
import { Faq } from '../sections/Faq';
import { Connect } from '../sections/Connect';

export function Home() {
  return (
    <div className="fade-up">
      <Hero />
      <LearnedAt />
      <Projects />
      <Build />
      <Facts />
      <Process />
      <About />
      <Story />
      <Beyond />
      <Faq />
      <Connect />
    </div>
  );
}
