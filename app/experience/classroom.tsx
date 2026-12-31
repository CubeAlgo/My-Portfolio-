const problemSource = 'https://live.poshenloh.com/past-contests/aime/2022I/problem/5';

export function Classroom() {
  return (
    <section className="experience-classroom" aria-labelledby="classroom-title">
      <div className="classroom-board">
        <div className="classroom-prompt">
          <h3 id="classroom-title">Classroom</h3>
          <p className="micro classroom-problem-label">2022 AIME I · Problem 5</p>
          <p>A straight river is 264 metres wide and flows east at 14 metres per minute. On the south bank, Melanie starts <var>D</var> metres downstream of Sherry. Melanie swims at 80 metres per minute relative to the water, and Sherry at 60.</p>
          <p>They set off at the same time and follow straight paths to a point on the north bank equally far from both starts. They reach it together. Find <var>D</var>.</p>
          <p className="chalk-note"><var>v</var><sub>ground</sub> = <var>v</var><sub>swim</sub> + <var>v</var><sub>current</sub> <span>Choose east as positive.</span></p>
        </div>
        <figure className="classroom-diagram">
          <svg viewBox="0 0 360 202" role="img" aria-labelledby="river-diagram-title river-diagram-description">
            <title id="river-diagram-title">River crossing diagram</title>
            <desc id="river-diagram-description">Sherry starts west of Melanie, D metres apart. Their straight paths meet at P on the north bank, directly opposite the midpoint of their starts. The parallel banks are 264 metres apart and the current points east.</desc>
            <path d="M24 33h312v105H24z" fill="var(--chalk-muted)" fillOpacity=".08" />
            <g fill="none" stroke="var(--chalk-muted)">
              <path d="M24 33h312M24 138h312" />
              <path d="M156 33v105" strokeDasharray="3 5" />
              <path d="M315 38v95m-4-89 4-6 4 6m-8 83 4 6 4-6" />
              <path d="M168 104h97m-7-5 7 5-7 5" />
              <path d="M74 179h164m-164-5v10m164-10v10" />
            </g>
            <g fill="none" stroke="var(--chalk)" strokeWidth="1.5">
              <path d="M74 138 156 33l82 105" />
              <path d="m108 81 9 7m78 0 9-7" />
            </g>
            <g fill="var(--chalk)">
              <circle cx="74" cy="138" r="3" /><circle cx="238" cy="138" r="3" /><circle cx="156" cy="33" r="3" />
              <g fontSize="13" textAnchor="middle">
                <text x="156" y="23">P</text>
                <text x="74" y="158">Sherry</text>
                <text x="238" y="158">Melanie</text>
                <text x="156" y="197" fontStyle="italic">D</text>
                <text x="284" y="79">264 m</text>
                <text x="218" y="123">14 m/min east</text>
              </g>
              <text x="24" y="23" fontSize="11">North bank</text>
              <text x="336" y="158" fontSize="11" textAnchor="end">South bank</text>
            </g>
          </svg>
        </figure>
        <p className="classroom-credit">Paraphrased from the Mathematical Association of America (MAA). <a className="experience-link" href={problemSource}>View the source <span aria-hidden="true">↗</span></a></p>
      </div>
      <svg className="classroom-floor" viewBox="0 219 680 95" aria-hidden="true">
        <path d="M0 219h680v95H0z" fill="var(--board-room)" />
        <path d="M0 227h680M90 314l126-95m-15 95 81-95m27 95 33-95m75 95-9-95m120 95-54-95m166 95-99-95M0 266h680" fill="none" stroke="var(--board-frame)" opacity=".42" />
        <g fill="var(--board-frame)" stroke="#402e27" strokeWidth="3" strokeLinejoin="round">
          <path d="M28 306v-37m114 34v-34m-85 25v-44m109 41v-41M53 240h121l-26 31H18z" />
          <path d="M248 314v-34m129 34v-34m-96 15v-32m113 32v-32m-118-11h129l-23 32H237z" />
          <path d="M490 299v-40m123 40v-40m-106 22v-40m123 40v-40m-128-7h128l-9 31H482z" />
        </g>
        <path d="m71 246 49 1-13 16-53-1Zm216 12 51 1-11 17-57-1Zm245-17 48 1-4 16-53-1Z" fill="var(--chalk)" stroke="#534637" strokeWidth="2" />
      </svg>
      <a className="experience-link classroom-return" href="#leading-aces"><span aria-hidden="true">↑</span> Leading Aces Academy</a>
    </section>
  );
}
