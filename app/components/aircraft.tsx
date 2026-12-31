export function Aircraft({ scale }: { scale: number }) {
  return (
    <g transform={`rotate(90) scale(${scale})`}>
      <path d="M0-27C3-27 4.5-20 4.5-13L4 13l-2 10H-2L-4 13l-.5-26C-4.5-20-3-27 0-27Z" fill="var(--plane-body)" stroke="var(--plane-trim)" strokeWidth=".7"/>
      <path d="M-3-5-26 9l-2 5 24-6Zm6 0L26 9l2 5L4 8ZM-3 13-13 22l1 3 12-4 12 4 1-3L3 13Z" fill="var(--plane-wing)" stroke="var(--plane-body)" strokeWidth=".7" strokeLinejoin="round"/>
      <path d="M-1.6-20Q0-22 1.6-20v3h-3.2Z" fill="var(--plane-trim)"/>
      <path d="M-1.7-12v11m3.4-11v11" stroke="var(--plane-trim)" strokeWidth=".65" strokeDasharray="1 1.8"/>
      <path d="M-9 0v9m18-9v9" stroke="var(--plane-body)" strokeWidth="2.7" strokeLinecap="round"/>
      <path d="M-26 10v3m52-3v3" stroke="var(--airport-light)" strokeWidth="1.6"/>
    </g>
  );
}
