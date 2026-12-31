'use client';

import { useState } from 'react';
import { chapters, type ChapterId } from '../content';
import { Achievement } from './achievement';
import { ChapterDrawing } from './chapter-drawing';
import { Icon } from './ui-icon';

export function ChapterIndex() {
  const [expanded, setExpanded] = useState<ChapterId | null>(null);

  return (
    <section className="index inset" id="index" tabIndex={-1} aria-labelledby="index-title">
      <div className="section-head">
        <h2 className="micro" id="index-title">Index</h2>
        <span className="micro">01—04</span>
      </div>
      {chapters.map((chapter, index) => {
        const { id, title, summary, topics } = chapter;
        const open = expanded === id;
        const headingId = `heading-${id}`;
        const detailsId = `details-${id}`;

        return (
          <article className="entry" id={id} key={id} tabIndex={-1} aria-labelledby={headingId}>
            <div className="entry-row" data-expanded={open}>
              <span className="entry-no micro" aria-hidden="true">{`0${index + 1}`}</span>
              <h3 id={headingId}>
                <button className="entry-toggle" type="button" aria-expanded={open} aria-controls={detailsId} onClick={() => setExpanded(open ? null : id)}>
                  {title}
                </button>
              </h3>
              <p className="entry-summary">{summary}</p>
              <ChapterDrawing chapter={id} />
              <span className="entry-mark"><Icon name={open ? 'minus' : 'plus'} /></span>
            </div>
            <div className="entry-detail" id={detailsId} hidden={!open}>
              <ul className="topics micro">
                {topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
              {'detail' in chapter && <p className="chapter-note">{chapter.detail}</p>}
              {id === 'mathematics' && <Achievement />}
            </div>
          </article>
        );
      })}
    </section>
  );
}
