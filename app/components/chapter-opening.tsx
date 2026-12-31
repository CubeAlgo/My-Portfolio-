import { chapters, type ChapterId } from '../content';
import { ChapterDrawing } from './chapter-drawing';

export function ChapterOpening({ chapter }: { chapter: ChapterId }) {
  const index = chapters.findIndex(({ id }) => id === chapter);
  const { title, summary } = chapters[index];

  return (
    <header className="chapter-opening">
      <div>
        <p className="micro chapter-kicker">Chapter 0{index + 1}</p>
        <h1>{title}</h1>
        <p className="chapter-summary">{summary}</p>
      </div>
      <ChapterDrawing chapter={chapter} />
    </header>
  );
}
