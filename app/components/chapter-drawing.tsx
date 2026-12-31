import type { ChapterId } from '../content';

const drawings = {
  mathematics: (
    <>
      <path className="drawing-fill" d="M14 54 43 9l42 45Z" />
      <path d="M14 54 43 9l42 45ZM43 9l8 45M14 54l52-20" />
      <circle cx="49.5" cy="34" r="24" />
      <path className="drawing-guide" d="M7 54h84M51 4v57" />
      <circle cx="50" cy="40" r="2" fill="currentColor" />
    </>
  ),
  projects: (
    <>
      <path className="drawing-fill" d="m19 21 29-13 31 13-31 14Z" />
      <path d="m19 21 29-13 31 13-31 14Zm0 11 29 14 31-14M19 43l29 14 31-14" />
      <path className="drawing-guide" d="M19 21v22m29-8v22m31-36v22" />
      <path d="M45 8h6M48 5v6M76 32h6M79 29v6" />
    </>
  ),
  experience: (
    <>
      <path className="drawing-fill" d="M19 53V41h20V29h20V17h20v36Z" />
      <path d="M19 53V41h20V29h20V17h20v36Zm20 0V41m20 12V29" />
      <path className="drawing-guide" d="m15 43 66-34M14 53h73" />
      <circle cx="79" cy="10" r="3" />
    </>
  ),
  beyond: (
    <>
      <path d="M18 42V17h25m12 0h25v25M18 48v8h25m12 0h25v-8" />
      <circle className="drawing-fill" cx="49" cy="37" r="17" />
      <circle cx="49" cy="37" r="17" />
      <path d="M43 21c-6 10-1 22 13 30m1-29c5 11 1 17-11 20" />
      <path className="drawing-guide" d="M49 10v52m-30-25h60" />
    </>
  ),
};

export function ChapterDrawing({ chapter }: { chapter: ChapterId }) {
  return (
    <svg className="chapter-drawing" viewBox="0 0 98 68" fill="none" stroke="currentColor" strokeWidth="1.15" aria-hidden="true">
      {drawings[chapter]}
    </svg>
  );
}
