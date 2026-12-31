import { Atmosphere } from './components/atmosphere';
import { ChapterIndex } from './components/chapter-index';
import { ContactCallout } from './components/contact';
import { Hero } from './components/hero';

export default function HomePage() {
  return (
    <Atmosphere>
      <Hero />
      <ChapterIndex />
      <ContactCallout />
    </Atmosphere>
  );
}
