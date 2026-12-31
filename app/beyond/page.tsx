import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { Cube } from '../components/cube';
import { PhotoGallery } from '../components/photo-gallery';
import { interests } from '../content';

export const metadata: Metadata = {
  title: 'Beyond the Screen',
  description: 'Photography, an interactive speedcube, and interests away from the screen.',
};

export default function BeyondPage() {
  return (
    <article className="chapter-page beyond-page inset">
      <ChapterOpening chapter="beyond" />
      <PhotoGallery />
      <section className="speedcubing" aria-labelledby="cube-title">
        <div><h2 id="cube-title">Speedcubing</h2><p>Turn a face clockwise as seen from that side. Rotate the view to see other faces.</p></div>
        <Cube />
      </section>
      <section className="interest-section" aria-labelledby="interests-title">
        <h2 id="interests-title">Other interests</h2>
        <ul className="interest-list">
          {interests.map((interest) => <li key={interest}>{interest}</li>)}
        </ul>
      </section>
    </article>
  );
}
