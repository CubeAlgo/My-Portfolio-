import Image from 'next/image';
import { problemPhotographs } from '../content';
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
              <stop stopColor="var(--steel-light)" />
              <stop offset=".23" stopColor="var(--steel)" />
              <stop offset=".48" stopColor="var(--steel-dark)" />
              <stop offset=".75" stopColor="var(--steel-light)" />
              <stop offset="1" stopColor="var(--steel-dark)" />
            </linearGradient>
            <linearGradient id="experience-door-bolt" x2="0" y2="1">
              <stop stopColor="var(--steel-light)" />
              <stop offset=".45" stopColor="var(--steel)" />
              <stop offset="1" stopColor="var(--steel-dark)" />
            </linearGradient>
            <pattern id="experience-brushed-steel" width="3" height="3" patternUnits="userSpaceOnUse">
              <path d="M0 .5h3" stroke="#f1f5f8" strokeOpacity=".15" />
            </pattern>
          </defs>
          <circle cx="180" cy="180" r="151" fill="#263643" stroke="var(--steel-light)" strokeWidth="2" />
          <g fill="url(#experience-door-bolt)" stroke="#273745" strokeWidth="2">
            {boltAngles.map((angle) => (
              <g key={angle} transform={`rotate(${angle} 180 180)`}>
                <rect className="safe-bolt" x="317" y="173" width="41" height="14" rx="3" />
              </g>
            ))}
          </g>
          <circle cx="180" cy="180" r="144" fill="url(#experience-door-steel)" stroke="#202e39" strokeWidth="3" />
          <circle cx="180" cy="180" r="123" fill="none" stroke="var(--steel-light)" strokeOpacity=".85" strokeWidth="2" />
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
          {problemPhotographs.length > 0 && (
            <section aria-labelledby="vault-exhibits-title">
              <h3 id="vault-exhibits-title">Original contest problems</h3>
              <p>I write problems for OMC and OIME. These are four of my contest problems.</p>
              <ul className="vault-exhibits" role="list">
                {problemPhotographs.map((image) => (
                  <li key={image.src} className="vault-exhibit">
                    <figure>
                      <a href={image.src} target="_blank" rel="noreferrer"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} /></a>
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="vault-contributions">
            <section><h3>Setting problems</h3><p>At OCMC, I suggest alternate solutions and help decide where a problem belongs in the contest. That means considering what a student can reasonably discover under time pressure.</p><a className="experience-link" href="#ocmc">Ontario Competitive Mathematics Committee ↑</a></section>
            <section><h3>Math at school</h3><p>Our club uses weekly problems and team rounds inspired by HMMT Guts to get members talking through approaches together.</p><a className="experience-link" href="#math-club">School Mathematics Club ↓</a></section>
            <section><h3>Inside MCM 45</h3><p>See how a relative-velocity problem becomes a lesson about choosing a useful point of view.</p><a className="experience-link" href="#classroom-title">Leading Aces classroom ↑</a></section>
          </div>
        </div>
      </details>
    </section>
  );
}
