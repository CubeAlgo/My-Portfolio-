import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { experiences } from '../content';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Mathematics teaching, OCMC problem setting and school club involvement.',
};

export default function ExperiencePage() {
  return (
    <article className="chapter-page experience-page inset">
      <ChapterOpening chapter="experience" />
      <ol className="experience-list">
        {experiences.map(({ title, area, description }, index) => (
          <li key={title}>
            <span className="micro" aria-hidden="true">0{index + 1}</span>
            <div><p className="micro">{area}</p><h2>{title}</h2></div>
            {description && <p>{description}</p>}
          </li>
        ))}
      </ol>
    </article>
  );
}
