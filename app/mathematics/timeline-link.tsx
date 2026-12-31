'use client';

import { useEffect, type ReactNode } from 'react';

function openGrade(id: string) {
  const details = document.getElementById(id)?.querySelector('details');
  if (details) details.open = true;
}

export function TimelineAnchors() {
  useEffect(() => {
    function revealHash() {
      if (/^#grade-(8|9|10|11|12)$/.test(location.hash)) openGrade(location.hash.slice(1));
    }
    revealHash();
    window.addEventListener('hashchange', revealHash);
    return () => window.removeEventListener('hashchange', revealHash);
  }, []);
  return null;
}

export function TimelineLink({ grade, children }: { grade: number; children: ReactNode }) {
  const id = `grade-${grade}`;
  return (
    <a href={`#${id}`} onClick={(event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      openGrade(id);
    }}>
      {children}
    </a>
  );
}
