import { Aircraft } from './aircraft';

const arrival = 'M1290 224C1044 247 983 385 845 453S368 484 -100 497';
const departure = 'M-110 490C229 480 525 470 688 458S1030 346 1310 282';
const runwayLights = Array.from({ length: 19 }, (_, index) => 6 + index * 42);
const serviceRoad = 'M-85 546 Q184 523 380 568 T765 572 Q990 515 1280 523';
const terminalRoad = 'M1265 367 Q1086 366 947 405 T601 418 Q299 397 -65 424';

export function AirportScene({ courtVisible }: { courtVisible: boolean }) {
  return (
    <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
      <g aria-hidden="true">
        <path d="M-50 237Q170 174 374 283T759 296Q1015 114 1250 223V800H-50Z" fill="var(--hill-far)"/>
        <path d="M-50 344Q159 321 331 416T701 389Q990 208 1250 347V800H-50Z" fill="var(--hill-middle)"/>
        <path d="M-60 693Q268 572 363 673T711 614Q961 447 1240 575V800H-60Z" fill="var(--hill-near)"/>
        <g fill="var(--airport-road)" opacity=".8">
          <path d="M-25 481 707 453l172 15-904 36Z"/>
          <path d="m626 453 318-68 56 7-286 71Z"/>
        </g>
        <g fill="none" stroke="var(--airport-line)" strokeWidth="2" opacity=".8">
          <path strokeDasharray="23 18" d="M-15 493 793 463M717 456l243-62" />
          <path d="M56 480v12m14-13v12m14-13v12m14-13v12m14-13v12" />
        </g>
        <g className="runway-lights" fill="var(--airport-light)">
          {runwayLights.map((x) => (
            <g key={x}>
              <circle cx={x} cy={485 - x * .037} r="1.7" />
              <circle cx={x} cy={505 - x * .039} r="1.7" />
            </g>
          ))}
        </g>
        {[departure, arrival].map((path, index) => (
          <g key={path} className={`runway-flight runway-flight-${index}`} style={{ offsetPath: `path('${path}')` }}>
            <g className="runway-flight-plane" transform={index === 0 ? 'scale(.58)' : 'scale(.53)'}>
              <Aircraft scale={1} />
            </g>
          </g>
        ))}
        <g className="airport-terminal-scene">
          <g transform="translate(715 315)" opacity=".91">
            <path d="M-23 74 226 76l131 39-244 13Z" fill="var(--field-shadow)" opacity=".42"/>
            <path d="M0 31 189 31 272 55 80 61Z" fill="var(--airport-roof)"/>
            <path d="M0 31v32l80 29V61Z" fill="var(--airport-metal)"/>
            <path d="M80 61 272 55v30L80 92Z" fill="var(--airport-metal)"/>
            <path d="M84 67 268 62v14L84 83Z" fill="var(--airport-window)"/>
            <path d="M17 39v24m18-18v25m18-18v25m18-18v25m29-15v18m18-18v17m18-18v18m18-18v17m18-17v17m18-18v17m18-17v16m18-17v17m18-18v17" stroke="var(--airport-line)" strokeWidth="2"/>
            <path d="M105 30V18l65-5 36 11v9Z" fill="var(--airport-roof)"/>
            <path d="M109 19l60-5 33 11-68 5Z" fill="var(--airport-line)"/>
            <path d="M105 93v22h22V92m58-3v20h19V88m44-2v17h14V86" fill="var(--airport-metal)"/>
          </g>
          <g transform="translate(970 247)">
            <path d="M-17 127 0 115l74 18-21 7Z" fill="var(--field-shadow)" opacity=".48"/>
            <path d="M-8 43H9l4 79H-14Z" fill="var(--airport-roof)"/>
            <path d="M0 43h9l4 79H2Z" fill="var(--airport-metal)"/>
            <path d="M-24 14H23l-5 23H-18Z" fill="var(--airport-window)"/>
            <path d="M-24 14-15 6h31l7 8Z" fill="var(--airport-roof)"/>
            <path d="M-15 18l3 15m10-15v15m10-15-1 15m11-15-3 15" stroke="var(--airport-roof)" strokeWidth="2"/>
            <path d="M-22 37h43L9 46H-8Z" fill="var(--airport-roof)"/>
            <path d="M0 6V-12m-5 5H5" stroke="var(--airport-metal)" strokeWidth="1.5"/>
            <circle className="tower-light" cx="0" cy="-12" r="3" fill="var(--airport-light)" />
          </g>
        </g>
        <g transform="translate(467 315) scale(.56)" opacity=".64">
          <path d="M-8 31H9l4 99H-14Z" fill="var(--airport-metal)"/>
          <path d="M-24 14H23l-5 23H-18Z" fill="var(--airport-window)"/>
          <path d="M-24 14-15 6h31l7 8Z" fill="var(--airport-roof)"/>
          <path d="M-12 18v15m11-15v15m11-15v15M0 6V-12" stroke="var(--airport-line)" strokeWidth="2"/>
        </g>
        <g fill="none">
          <path d={terminalRoad} stroke="var(--airport-road)" strokeWidth="8"/>
          <path d={terminalRoad} stroke="var(--airport-line)" strokeWidth="1" strokeDasharray="8 12"/>
          <path d={serviceRoad} stroke="var(--airport-road)" strokeWidth="15"/>
          <path d={serviceRoad} stroke="var(--airport-line)" strokeWidth="1.2" strokeDasharray="12 10"/>
        </g>
        {[terminalRoad, serviceRoad, serviceRoad].map((path, index) => (
          <g key={index} className={`airport-car airport-car-${index}`} style={{ offsetPath: `path('${path}')` }}>
            <rect x="-9" y="-2" width="19" height="6" rx="2" fill="var(--field-shadow)" opacity=".4"/>
            <rect x="-9" y="-4" width="17" height="7" rx="2" fill={['var(--airport-roof)', 'var(--fold-rose)', 'var(--airport-line)'][index]}/>
            <path d="M-4-3h7v4h-7Z" fill="var(--plane-body)"/>
            <path d="M6-3v1m0 3v1" stroke="var(--airport-light)"/>
          </g>
        ))}
      </g>
      <a className="airport-court-scene" href="/beyond#tennis-title" aria-label="Play tennis on Beyond the Screen"
        aria-hidden={!courtVisible} tabIndex={courtVisible ? 0 : -1} data-active={courtVisible}>
        <g transform="matrix(.92 .02 -.43 .61 550 581)">
          <rect x="-9" y="-8" width="297" height="162" fill="var(--hill-near)" opacity=".65"/>
          <rect className="airport-court-hit" x="0" y="0" width="278" height="145" rx="7" fill="var(--court-edge)" stroke="var(--court-edge)" strokeWidth="3"/>
          <rect x="20" y="15" width="238" height="115" fill="var(--court)"/>
          <path d="M20 15H258V130H20ZM20 31H258M20 114H258M77 31V114M201 31V114M77 72H201" fill="none" stroke="var(--court-line)" strokeWidth="2"/>
          <path d="M141 8v128" stroke="var(--field-shadow)" strokeWidth="6"/>
          <path d="M138 8v128" stroke="var(--court-line)" strokeWidth="2"/>
          <g fill="var(--court-line)"><circle cx="45" cy="85" r="4"/><circle cx="228" cy="60" r="4"/></g>
          <circle className="court-ball" cx="0" cy="0" r="3" fill="var(--court-ball)"/>
          <path d="M7 138H267M4 8v128m269-128v128" stroke="var(--airport-roof)" strokeDasharray="2 3" fill="none"/>
        </g>
      </a>
    </svg>
  );
}
