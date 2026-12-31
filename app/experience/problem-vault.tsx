const exhibits = ['2026 OMC P22', '2026 OMC P24', 'OIME 2026 P4', 'OIME 2025 P4'];
const fastenerAngles = Array.from({ length: 16 }, (_, index) => index * 22.5);
const boltAngles = [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345];

function SafeDoor() {
  return (
    <div className="safe-stage" aria-hidden="true">
      <div className="safe-chamber" />
      <div className="safe-frame" />
      <div className="safe-hinge safe-hinge--upper" />
      <div className="safe-hinge safe-hinge--lower" />
      <div className="safe-door">
        <div className="safe-door-edge" />
        <svg className="safe-face" viewBox="0 0 360 360">
          <defs>
            <linearGradient id="experience-door-steel" x1="0" x2="1" y1="0" y2="1">
              <stop stopColor="#e0e6ea" />
              <stop offset=".23" stopColor="#8798a6" />
              <stop offset=".48" stopColor="#475969" />
              <stop offset=".75" stopColor="#b0bdc7" />
              <stop offset="1" stopColor="#627586" />
            </linearGradient>
            <linearGradient id="experience-door-bolt" x2="0" y2="1">
              <stop stopColor="#eef4f7" />
              <stop offset=".45" stopColor="#a4b2be" />
              <stop offset="1" stopColor="#354553" />
            </linearGradient>
            <pattern id="experience-brushed-steel" width="3" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 .5h3" stroke="#f1f5f8" strokeOpacity=".15" />
            </pattern>
          </defs>
          <circle cx="180" cy="180" r="151" fill="#263643" stroke="#c3cdd5" strokeWidth="2" />
          <g fill="url(#experience-door-bolt)" stroke="#273745" strokeWidth="2">
            {boltAngles.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 180 180)`}>
                <rect className="safe-bolt" x="317" y="173" width="41" height="14" rx="3" />
              </g>
            ))}
          </g>
          <circle cx="180" cy="180" r="144" fill="url(#experience-door-steel)" stroke="#202e39" strokeWidth="3" />
          <circle cx="180" cy="180" r="123" fill="none" stroke="#d3dee6" strokeOpacity=".85" strokeWidth="2" />
          <circle cx="180" cy="180" r="117" fill="url(#experience-brushed-steel)" stroke="#485969" />
          <g fill="#c6d1d9" stroke="#344653" strokeWidth="1.5">
            {fastenerAngles.map((angle) => <circle key={angle} cx="180" cy="46" r="3.5" transform={`rotate(${angle} 180 180)`} />)}
          </g>
          <circle cx="180" cy="180" r="82" fill="#20303b" opacity=".23" />
          <g className="safe-wheel">
            <g stroke="#283743" strokeWidth="11">
              <path d="M180 110v140m-61-105 122 70m0-70-122 70" />
              <circle cx="180" cy="180" r="69" fill="none" strokeWidth="17" />
            </g>
            <g stroke="url(#experience-door-steel)" strokeWidth="7">
              <path d="M180 110v140m-61-105 122 70m0-70-122 70" />
              <circle cx="180" cy="180" r="69" fill="none" strokeWidth="12" />
            </g>
            <circle cx="180" cy="180" r="21" fill="url(#experience-door-steel)" stroke="#273745" strokeWidth="3" />
            <circle cx="180" cy="180" r="6" fill="#273745" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function ProblemVault() {
  return (
    <section className="experience-vault" id="problem-vault" aria-labelledby="vault-title">
      <h2 id="vault-title">Problem Vault</h2>
      <details className="vault-disclosure">
        <summary className="vault-trigger">
          <SafeDoor />
          <span className="vault-action micro">
            <span className="vault-open-label">Open vault <span aria-hidden="true">↓</span></span>
            <span className="vault-close-label">Close vault <span aria-hidden="true">↑</span></span>
          </span>
        </summary>
        <div className="vault-contents">
          <section aria-labelledby="vault-exhibits-title">
            <h3 id="vault-exhibits-title">Original contest problems</h3>
            <p>I write problems for OMC and OIME. These exhibit spaces are reserved for the contest pages that show the problems in print.</p>
            <ul className="vault-exhibits" role="list">
              {exhibits.map((exhibit) => (
                <li key={exhibit} className="vault-exhibit">
                  <figure>
                    <svg viewBox="0 0 160 110" aria-hidden="true">
                      <path d="M37 9H112L128 25V101H37ZM112 9v17h16M55 43h52M55 54h37M55 66h47M55 77h24" stroke="currentColor" fill="none" />
                    </svg>
                    <figcaption>{exhibit}<span className="micro">Image unavailable</span></figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </section>
          <div className="vault-contributions">
            <section><h3>Setting problems</h3><p>At OCMC, I suggest alternate solutions and help decide where a problem belongs in the contest. That means considering what a student can reasonably discover under time pressure.</p><a className="experience-link" href="#ocmc">Ontario Competitive Mathematics Committee ↑</a></section>
            <section><h3>Math at school</h3><p>Our club uses weekly problems and team rounds inspired by HMMT Guts to get members talking through approaches together.</p><a className="experience-link" href="#math-club">School Mathematics Club ↓</a></section>
            <section><h3>Inside MCM 45</h3><p>See how a relative-velocity problem becomes a lesson about choosing a useful point of view.</p><a className="experience-link" href="#classroom-title">Leading Aces classroom ↑</a></section>
            <section><h3>Other mathematical work</h3><p>This space is reserved for additional contributions and problem images.</p></section>
          </div>
        </div>
      </details>
    </section>
  );
}
