import Link from 'next/link';
import { chapters } from '../content';
import { ChapterDrawing } from './chapter-drawing';
import { Reveal } from './reveal';
import { Icon } from './ui-icon';

export function ChapterIndex() {
  return (
    <section className="index inset" id="index" tabIndex={-1} aria-labelledby="index-title">
      <div className="section-head">
        <h2 className="micro" id="index-title">Chapter index</h2>
      </div>
      {chapters.map(({ id, title, summary }, index) => (
        <article className="entry" key={id}>
          <Reveal delay={index * .045}><Link className="entry-row" href={`/${id}`} aria-labelledby={`index-${id}`}>
            <span className="entry-no micro" aria-hidden="true">{`0${index + 1}`}</span>
            <h3 id={`index-${id}`}>{title}</h3>
            <p className="entry-summary">{summary}</p>
            <ChapterDrawing chapter={id} />
            <span className="entry-mark"><Icon name="external" /></span>
          </Link></Reveal>
        </article>
      ))}
    </section>
  );
}
