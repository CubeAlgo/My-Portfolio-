const serviceRoad = 'M-85 546 Q184 523 380 568 T765 572 Q990 515 1280 523';
const terminalRoad = 'M1265 367 Q1086 366 947 405 T601 418 Q299 397 -65 424';

export function AirportScene() {
  return (
    <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
      <path d="M-50 237Q170 174 374 283T759 296Q1015 114 1250 223V800H-50Z" fill="#c6d0ae"/>
      <path d="M-50 344Q159 321 331 416T701 389Q990 208 1250 347V800H-50Z" fill="#b3c39f"/>
      <path d="M-60 693Q268 572 363 673T711 614Q961 447 1240 575V800H-60Z" fill="#9eb99b"/>
      <g fill="#a3ada4" opacity=".8">
        <path d="M-25 481 707 453l172 15-904 36Z"/>
        <path d="m626 453 318-68 56 7-286 71Z"/>
      </g>
      <g fill="none" stroke="#f4eddd" strokeWidth="2" opacity=".8">
        <path strokeDasharray="23 18" d="M-15 493 793 463M717 456l243-62" />
        <path d="M56 480v12m14-13v12m14-13v12m14-13v12m14-13v12" />
      </g>
      <g className="airport-terminal-scene">
        <g transform="translate(715 315)" opacity=".91">
          <path d="M-23 74 226 76l131 39-244 13Z" fill="#7e8d80" opacity=".42"/>
          <path d="M0 31 189 31 272 55 80 61Z" fill="#e1e3d3"/>
          <path d="M0 31v32l80 29V61Z" fill="#a4b2aa"/>
          <path d="M80 61 272 55v30L80 92Z" fill="#adb9b3"/>
          <path d="M84 67 268 62v14L84 83Z" fill="#768f94"/>
          <path d="M17 39v24m18-18v25m18-18v25m18-18v25m29-15v18m18-18v17m18-18v18m18-18v17m18-17v17m18-18v17m18-17v16m18-17v17m18-18v17" stroke="#dde1d6" strokeWidth="2"/>
          <path d="M105 30V18l65-5 36 11v9Z" fill="#b7c7c1"/>
          <path d="M109 19l60-5 33 11-68 5Z" fill="#e8e7d8"/>
          <path d="M105 93v22h22V92m58-3v20h19V88m44-2v17h14V86" fill="#9aaea7"/>
        </g>
        <g transform="translate(970 247)">
          <path d="M-17 127 0 115l74 18-21 7Z" fill="#718577" opacity=".48"/>
          <path d="M-8 43H9l4 79H-14Z" fill="#b2b9ae"/>
          <path d="M0 43h9l4 79H2Z" fill="#87999a"/>
          <path d="M-24 14H23l-5 23H-18Z" fill="#6a848e"/>
          <path d="M-24 14-15 6h31l7 8Z" fill="#dedfd3"/>
          <path d="M-15 18l3 15m10-15v15m10-15-1 15m11-15-3 15" stroke="#bfccc3" strokeWidth="2"/>
          <path d="M-22 37h43L9 46H-8Z" fill="#cbd2c6"/>
          <path d="M0 6V-12m-5 5H5" stroke="#6b818a" strokeWidth="1.5"/>
        </g>
      </g>
      <g transform="translate(467 315) scale(.56)" opacity=".64">
        <path d="M-8 31H9l4 99H-14Z" fill="#9aafa7"/>
        <path d="M-24 14H23l-5 23H-18Z" fill="#6f8b91"/>
        <path d="M-24 14-15 6h31l7 8Z" fill="#e0e2d4"/>
        <path d="M-12 18v15m11-15v15m11-15v15M0 6V-12" stroke="#dbe1d8" strokeWidth="2"/>
      </g>
      <g fill="none">
        <path d={terminalRoad} stroke="#8d9f96" strokeWidth="8"/>
        <path d={terminalRoad} stroke="#e8e7cf" strokeWidth="1" strokeDasharray="8 12"/>
        <path d={serviceRoad} stroke="#8d9f96" strokeWidth="15"/>
        <path d={serviceRoad} stroke="#e8e7cf" strokeWidth="1.2" strokeDasharray="12 10"/>
      </g>
      {[terminalRoad, serviceRoad, serviceRoad].map((path, index) => (
        <g key={index} className={`airport-car airport-car-${index}`} style={{ offsetPath: `path('${path}')` }}>
          <rect x="-9" y="-2" width="19" height="6" rx="2" fill="#495e58" opacity=".4"/>
          <rect x="-9" y="-4" width="17" height="7" rx="2" fill={['#dad7bb', '#8e5956', '#e1d7b6'][index]}/>
          <path d="M-4-3h7v4h-7Z" fill="#647b7f"/>
          <path d="M6-3v1m0 3v1" stroke="#f5ecd0"/>
        </g>
      ))}
      <g className="airport-court-scene">
        <g transform="matrix(.92 .02 -.43 .61 550 581)">
          <rect x="-9" y="-8" width="297" height="162" fill="#8da38b" opacity=".65"/>
          <rect x="0" y="0" width="278" height="145" rx="7" fill="#637f73" stroke="#6e8d7e" strokeWidth="3"/>
          <rect x="20" y="15" width="238" height="115" fill="#547d86"/>
          <path d="M20 15H258V130H20ZM20 31H258M20 114H258M77 31V114M201 31V114M77 72H201" fill="none" stroke="#ededd6" strokeWidth="2"/>
          <path d="M141 8v128" stroke="#334d52" strokeWidth="6"/>
          <path d="M138 8v128" stroke="#f1edd3" strokeWidth="2"/>
          <g fill="#e5debd"><circle cx="45" cy="85" r="4"/><circle cx="228" cy="60" r="4"/></g>
          <circle className="court-ball" cx="0" cy="0" r="3" fill="#f3f49b"/>
          <path d="M7 138H267M4 8v128m269-128v128" stroke="#b2c1a8" strokeDasharray="2 3" fill="none"/>
        </g>
      </g>
    </svg>
  );
}
