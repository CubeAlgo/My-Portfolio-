import type { Metadata } from 'next';
import { Cube } from '../components/cube';
import { PhotoGallery } from '../components/photo-gallery';
import { photographs } from '../content';
import './beyond.css';

export const metadata: Metadata = {
  title: 'Beyond the Screen',
  description: 'Photography, an interactive speedcube, and interests away from the screen.',
};

const interests = [
  { title: 'Tennis & biking', detail: 'Time on the court and out on two wheels.' },
  { title: 'Cooking', detail: 'Exploring different cuisines and trying recipes at home.' },
  { title: 'LEGO designs', detail: 'Designing builds one brick at a time.' },
  { title: 'Gardening', detail: 'Growing and tending plants.' },
  { title: 'Travel', detail: 'Exploring new places.' },
  { title: 'Books', detail: 'Agatha Christie mysteries and math books.' },
  { title: 'Games', detail: 'FIFA matches and Asphalt races.' },
];

function ApertureDrawing() {
  const blades = Array.from({ length: 6 }, (_, index) => index * 60);

  return (
    <svg className="beyond-aperture" viewBox="0 0 480 300" fill="none" aria-hidden="true">
      <path d="M37 78V33h54m298 0h54v45M37 222v45h54m298 0h54v-45" stroke="currentColor" />
      <path d="M37 150h406M240 33v234M139 55l202 190m-202 0L341 55" stroke="currentColor" strokeDasharray="2 5" opacity=".55" />
      <circle cx="240" cy="150" r="115" stroke="currentColor" />
      <circle cx="240" cy="150" r="99" stroke="currentColor" />
      <circle cx="240" cy="150" r="94" stroke="currentColor" strokeDasharray="1 4" />
      {blades.map((angle) => (
        <path key={angle} d="M240 51a99 99 0 0 1 85.74 49.5L280 150l-20-34.64-40 0Z" transform={`rotate(${angle} 240 150)`} fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeLinejoin="round" />
      ))}
      <circle cx="240" cy="150" r="4" fill="currentColor" />
      <path d="M51 137v26m-13-13h26m365-13v26m-13-13h26" stroke="currentColor" />
    </svg>
  );
}

export default function BeyondPage() {
  return (
    <article className="chapter-page beyond-page inset">
      <header className="beyond-opening">
        <div>
          <p className="micro">Chapter 04</p>
          <h1>Beyond<br />the Screen</h1>
          <p>Photography, speedcubing, and a few other ways I spend my time.</p>
        </div>
        <ApertureDrawing />
      </header>
      <PhotoGallery photographs={photographs} />
      <section className="beyond-section" aria-labelledby="cube-title">
        <header className="beyond-section-head">
          <h2 id="cube-title">Speedcubing</h2>
          <p>Pick a face to turn it clockwise as seen from that side. The prime symbol (′) turns it counterclockwise.</p>
        </header>
        <Cube />
      </section>
      <section className="beyond-section beyond-interests" aria-labelledby="interests-title">
        <header className="beyond-section-head">
          <h2 id="interests-title">Other interests</h2>
        </header>
        <ul>
          {interests.map(({ title, detail }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
