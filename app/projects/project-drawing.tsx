export function ProjectDrawing({ kind }: { kind: 'deskly' | 'echo' | 'alarm' }) {
  if (kind === 'alarm') {
    return (
      <svg className="alarm-drawing" viewBox="0 0 200 122" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path opacity=".3" strokeDasharray="3 5" d="M12 61h176M100 8v105" />
        <path d="M72 91l-12 17m68-17 12 17M65 38a16 16 0 0 1 22-21m26 0a16 16 0 0 1 22 21" />
        <circle cx="100" cy="61" r="41" fill="var(--preview-paper)" />
        <circle cx="100" cy="61" r="33" opacity=".35" />
        <path strokeLinecap="round" d="M100 40v21l15 8M100 31v4m0 52v4M70 61h4m52 0h4M45 31q-15 14-13 34m123-34q15 14 13 34" />
        <circle cx="100" cy="61" r="3" fill="currentColor" />
      </svg>
    );
  }

  if (kind === 'echo') {
    return (
      <svg className="case-art" viewBox="0 0 560 328" aria-hidden="true">
        <path d="M36 72h488M36 256h488M84 37v254m196-254v254m196-254v254" stroke="currentColor" opacity=".32" strokeDasharray="3 6" />
        <path d="M48 72h-12v12m476-12h12v12M36 244v12h12m476-12v12h-12" stroke="currentColor" fill="none" />
        {[23, 12, 0].map((offset) => (
          <text key={offset} x={280 + offset} y={203 - offset} textAnchor="middle" fill={offset ? 'none' : 'currentColor'} stroke={offset ? 'currentColor' : 'none'} opacity={offset ? .35 : 1} fontFamily="var(--serif)" fontSize="132">Echo</text>
        ))}
      </svg>
    );
  }

  return (
    <svg className="case-art deskly-art" viewBox="0 0 560 376" role="img" aria-labelledby="deskly-plan-title">
      <title id="deskly-plan-title">Example Deskly classroom plan with a front teacher desk and four groups of student seats</title>
      <rect x="22" y="21" width="516" height="334" rx="5" fill="#f7f3e8" stroke="currentColor" />
      <path d="M22 68h516M159 68v287" stroke="currentColor" opacity=".5" />
      <text x="42" y="50" className="plan-title">Room plan</text>
      <text x="513" y="49" textAnchor="end" className="plan-label">SAMPLE CLASS</text>
      <text x="42" y="101" className="plan-label">OPTIONS</text>
      {['A', 'B', 'C', 'D', 'E'].map((option, index) => (
        <g key={option} transform={`translate(41 ${116 + index * 36})`}>
          <rect width="99" height="27" rx="2" fill={index === 0 ? '#27479e' : '#f7f3e8'} stroke="#27479e" />
          <text x="12" y="18" className="plan-label" fill={index === 0 ? '#fff' : 'currentColor'}>Option {option}</text>
        </g>
      ))}
      <rect x="287" y="86" width="123" height="29" rx="2" fill="#dbe4f3" stroke="currentColor" />
      <text x="348.5" y="105" textAnchor="middle" className="plan-label">TEACHER</text>
      <path d="M179 129h339m-170 8v188" stroke="currentColor" strokeDasharray="3 5" opacity=".4" />
      {[
        { x: 192, y: 145, seats: ['AM', 'LE', 'JW', 'SK'] },
        { x: 368, y: 145, seats: ['CL', 'NP', 'ID', 'ZB'] },
        { x: 192, y: 237, seats: ['TG', 'RA', 'VP', 'HF'] },
        { x: 368, y: 237, seats: ['EO', 'MB', 'KD', 'AS'] },
      ].map(({ x, y, seats }, table) => (
        <g key={seats[0]} transform={`translate(${x} ${y})`}>
          <rect width="136" height="76" rx="4" fill="none" stroke="currentColor" opacity=".6" />
          {seats.map((seat, index) => (
            <g key={seat} transform={`translate(${8 + (index % 2) * 62} ${8 + Math.floor(index / 2) * 32})`}>
              <rect width="58" height="28" rx="2" fill={table === 0 && index === 0 ? '#c1d3f0' : '#e8e7e0'} />
              <text x="29" y="18" className="plan-label" textAnchor="middle">{seat}</text>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
