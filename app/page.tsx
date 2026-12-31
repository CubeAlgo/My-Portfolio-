import { Atmosphere } from './components/atmosphere';
import { ChapterIndex } from './components/chapter-index';
import { ContactCallout } from './components/contact';
import { Hero } from './components/hero';
import { Reveal } from './components/reveal';
import { Sports } from './components/sports';
import './journey.css';

export default function HomePage() {
  return (
    <Atmosphere sky={<><Hero /><ChapterIndex /></>} earth={<Sports />}
      ocean={<Reveal><ContactCallout /></Reveal>} />
  );
}
