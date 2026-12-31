import Link from 'next/link';
import { Atmosphere } from './components/atmosphere';
import { ChapterIndex } from './components/chapter-index';
import { ContactCallout } from './components/contact';
import { Hero } from './components/hero';
import { Reveal } from './components/reveal';
import { Icon } from './components/ui-icon';
import './journey.css';

export default function HomePage() {
  return (
    <Atmosphere sky={<Hero />} earth={
      <>
        <ChapterIndex />
        <div className="airport-clearing inset">
          <Link className="text-link micro" href="/achievements">Explore achievements <Icon name="external" /></Link>
          <Link className="text-link micro" href="/beyond#tennis-title">Play tennis <Icon name="external" /></Link>
        </div>
      </>
    } ocean={<Reveal><ContactCallout /></Reveal>} />
  );
}
