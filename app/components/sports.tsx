import { Reveal } from './reveal';
import { TennisGame } from './tennis-game';

function TennisCourt() {
  return (
    <svg className="sports-drawing tennis-drawing" viewBox="0 0 640 390" role="img" aria-label="Two players rally across an aerial tennis court">
      <path d="M0 0H640V390H0Z" fill="#acc0a0"/>
      <path d="M0 334Q143 309 285 330T640 340V390H0Z" fill="#9eb496"/>
      <path d="M0 355Q162 342 251 356T640 371" stroke="#e0e2c8" strokeWidth="14" fill="none"/>
      <rect x="69" y="36" width="502" height="288" fill="#3c685f" stroke="#76968a" strokeWidth="7"/>
      <rect x="105" y="64" width="430" height="232" fill="#597d84"/>
      <path d="M105 64H535V296H105ZM105 94H535M105 266H535M205 94V266M435 94V266M205 180H435" fill="none" stroke="#f0eed8" strokeWidth="2"/>
      <path d="M320 49V311" stroke="#293d44" strokeWidth="8"/><path d="M317 49V311" stroke="#e5e2ce" strokeWidth="2"/>
      <path d="M308 51V310M311 51V310" stroke="#c1cdbe" opacity=".37"/>
      <g fill="#738f73" stroke="#8fa789" strokeWidth="3">
        {[20, 42, 599, 622].map((x) => <g key={x}><circle cx={x} cy="91" r="13"/><circle cx={x} cy="145" r="12"/><circle cx={x} cy="200" r="14"/><circle cx={x} cy="262" r="12"/></g>)}
      </g>
      <g transform="translate(143 201)">
        <g className="rally-player"><ellipse cx="7" cy="8" rx="8" ry="3" fill="#304749" opacity=".55"/>
          <path d="M-1 6l-4 9m7-8 5 7m-2-9 10 2" stroke="#263748" strokeWidth="3" strokeLinecap="round"/>
          <path d="M-1 1L4 7" stroke="#ede5d0" strokeWidth="9" strokeLinecap="round"/><circle cy="-4" r="4" fill="#d0a588"/>
          <ellipse cx="18" cy="8" rx="5" ry="3" fill="none" stroke="#e6e3cf" strokeWidth="1.5"/>
        </g>
      </g>
      <g transform="translate(493 159) rotate(180)">
        <g className="rally-player rally-player-away"><ellipse cx="7" cy="8" rx="8" ry="3" fill="#304749" opacity=".55"/>
          <path d="M-1 6l-4 9m7-8 5 7m-2-9 10 2" stroke="#263748" strokeWidth="3" strokeLinecap="round"/>
          <path d="M-1 1L4 7" stroke="#b04658" strokeWidth="9" strokeLinecap="round"/><circle cy="-4" r="4" fill="#c8997a"/>
          <ellipse cx="18" cy="8" rx="5" ry="3" fill="none" stroke="#e6e3cf" strokeWidth="1.5"/>
        </g>
      </g>
      <circle className="rally-ball" cx="0" cy="0" r="4" fill="#f3f49b" stroke="#394a54" strokeWidth="1"/>
    </svg>
  );
}

function FootballPitch() {
  return (
    <svg className="sports-drawing football-drawing" viewBox="0 0 640 390" role="img" aria-label="An aerial football pitch with players passing the ball">
      <rect width="640" height="390" fill="#a5b99c"/>
      <path d="M0 0H640V27H0ZM0 360H640V390H0Z" fill="#96ac92"/>
      <rect x="36" y="41" width="568" height="308" fill="#66865f"/>
      {[42, 174, 306, 438, 570].map((x) => <path key={x} d={`M${x} 41h33v308h-33Z`} fill="#71916a"/>)}
      <g fill="none" stroke="#e6ebd6" strokeWidth="2">
        <path d="M55 58H585V332H55ZM320 58V332M55 112h84v166H55m530-166h-84v166h84M55 157h35v76H55m530-76h-35v76h35"/>
        <path d="M55 174H44v42h11m530-42h11v42h-11m-457-51a38 38 0 0 1 0 76m368-76a38 38 0 0 0 0 76"/>
        <circle cx="320" cy="195" r="42"/>
      </g>
      <g fill="#e6ebd6"><circle cx="320" cy="195" r="3"/><circle cx="112" cy="195" r="2"/><circle cx="528" cy="195" r="2"/></g>
      {[[184, 133], [315, 238], [466, 155], [226, 252], [342, 126], [447, 239]].map(([x, y], index) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <g className="pitch-player" style={{ animationDelay: `${index * -.49}s` }}>
            <ellipse cx="5" cy="5" rx="8" ry="3" fill="#374b46" opacity=".52"/>
            <path d="M-1 4l-3 6m5-6 4 5" stroke="#203941" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M-1 0L2 4" stroke={index < 3 ? '#f2e7cb' : '#263e75'} strokeWidth="8" strokeLinecap="round"/>
            <circle cy="-4" r="3.5" fill="#c99f84"/>
          </g>
        </g>
      ))}
      <circle className="pitch-ball" cx="0" cy="0" r="4" fill="#f8efdb" stroke="#253738" strokeWidth="1"/>
    </svg>
  );
}

export function Sports() {
  return (
    <section className="sports inset" aria-labelledby="sports-title">
      <Reveal className="sports-intro" lift>
        <p className="micro">At ground level</p>
        <h2 id="sports-title">Earth</h2>
      </Reveal>
      <article className="sports-entry">
        <Reveal className="sports-description">
          <h3>Tennis court</h3>
          <p>I started playing in Grade 8 and went on to qualify for the city championships in varsity doubles in Grades 11 and 12.</p>
          <details className="tennis-discovery">
            <summary>Play a rally</summary>
            <TennisGame />
          </details>
        </Reveal>
        <Reveal delay={.06} lift><TennisCourt /></Reveal>
      </article>
      <article className="sports-entry football-entry">
        <Reveal className="sports-description">
          <h3>Football pitch</h3>
          <p>From above, the pitch makes it easy to follow the passing lanes.</p>
        </Reveal>
        <Reveal delay={.06} lift><FootballPitch /></Reveal>
      </article>
    </section>
  );
}
