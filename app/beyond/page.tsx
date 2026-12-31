import type { Metadata } from 'next';
import { Cube } from '../components/cube';
import { PhotoGallery, type GalleryEntry } from '../components/photo-gallery';
import { TennisGame } from '../components/tennis-game';
import { photographs } from '../content';
import './beyond.css';

export const metadata: Metadata = {
  title: 'Beyond the Screen',
  description: 'Photography, LEGO designs, an interactive speedcube, and a tennis rally game.',
};

const photographySlots: GalleryEntry[] = [
  { width: 900, height: 600, caption: 'Photo 5 · Landscape slot' },
  { width: 450, height: 600, caption: 'Photo 10 · Portrait slot' },
  { width: 750, height: 600, caption: 'Car photography slot' },
];

const exhibitionSlots: GalleryEntry[] = [
  { width: 920, height: 640, caption: 'Main build photo slot' },
  { width: 440, height: 300, caption: 'Build photo slot' },
  { width: 440, height: 300, caption: 'Detail photo slot' },
];

const interests = [
  { title: 'Biking', detail: 'Getting out on two wheels.' },
  { title: 'Cooking', detail: 'Exploring different cuisines and trying recipes at home.' },
  { title: 'Gardening', detail: 'Growing and tending plants.' },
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

function GardenVine({ edge = false }: { edge?: boolean }) {
  return (
    <svg className={edge ? "beyond-vine beyond-vine-edge" : "beyond-vine"} viewBox="0 0 124 54" fill="none" aria-hidden="true">
      <path d="M1 48c31 5 41-15 65-19 20-3 40 6 55-16" stroke="currentColor" />
      <g fill="currentColor">
        <path d="M28 46C26 35 17 31 9 32c3 9 9 13 19 14Z" />
        <path d="M43 40c0-10 5-18 17-21-2 10-8 17-17 21Z" />
        <path d="M69 29c7 0 19 5 22 17-11-2-19-8-22-17Z" />
        <path d="M93 29c-4-10 0-19 8-24 2 11-2 18-8 24Z" />
        <path d="M111 23c1-10 5-15 12-17 0 9-5 14-12 17Z" />
      </g>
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
      <PhotoGallery
        title="Photography"
        description="I photograph landscapes, scenery, and cars, and try different styles as I go."
        entries={photographs.length ? photographs : photographySlots}
      />
      <section className="beyond-section" aria-labelledby="cube-title">
        <header className="beyond-section-head">
          <h2 id="cube-title">Speedcubing</h2>
          <p>Pick a face to turn it clockwise as seen from that side. The prime symbol (′) turns it counterclockwise.</p>
        </header>
        <Cube />
      </section>
      <PhotoGallery
        title="LEGO exhibition"
        description="A space for photos of my LEGO builds."
        layout="exhibition"
        entries={exhibitionSlots}
      />
      <section className="beyond-section beyond-tennis" aria-labelledby="tennis-title">
        <header className="beyond-section-head">
          <div><h2 id="tennis-title">Tennis</h2><p>Keep a rally going as the returns get faster.</p></div>
          <GardenVine edge />
        </header>
        <TennisGame />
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
              {title === 'Gardening' && <GardenVine />}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
