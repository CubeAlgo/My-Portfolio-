'use client';

import Image from 'next/image';
import { useId, useRef, useState, type AnimationEvent, type ReactNode } from 'react';
import { problemPhotographs, type PortfolioImage } from '../content';
import { useReducedMotion } from '../hooks/use-reduced-motion';

const exhibits: readonly PortfolioImage[] = problemPhotographs.filter(({ src }) => src.trim());
type VaultState = 'closed' | 'opening' | 'room';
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

function VaultDrawer({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="vault-drawer">
      <summary>
        <span>{title}</span>
        <span className="vault-drawer-pull" aria-hidden="true" />
      </summary>
      <div className="vault-drawer-content">{children}</div>
    </details>
  );
}

export function ProblemVault() {
  const [state, setState] = useState<VaultState>('closed');
  const prefersReducedMotion = useReducedMotion();
  const roomId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  function enterRoom() {
    if (document.activeElement === skip.current) trigger.current?.focus();
    setState('room');
  }

  function closeVault() {
    trigger.current?.focus();
    setState('closed');
  }

  function finishCamera(event: AnimationEvent<HTMLDivElement>) {
    if (state === 'opening' && event.target === event.currentTarget) enterRoom();
  }

  return (
    <section
      className="experience-vault"
      id="problem-vault"
      aria-labelledby="vault-title"
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && state !== 'closed') {
          event.preventDefault();
          closeVault();
        }
      }}
    >
      <h2 id="vault-title">Problem Vault</h2>
      <div className="vault-disclosure" data-state={state}>
        <div className="vault-controls">
          <button
            type="button"
            className="vault-action"
            ref={trigger}
            aria-controls={roomId}
            aria-expanded={state === 'room'}
            onClick={() => {
              if (state === 'closed') setState(prefersReducedMotion ? 'room' : 'opening');
              else closeVault();
            }}
          >
            {state === 'closed' ? 'Open vault' : 'Close vault'}
          </button>
          {state === 'opening' && (
            <button type="button" className="vault-action" ref={skip} onClick={enterRoom}>
              Skip animation
            </button>
          )}
        </div>
        <div className="vault-scene">
          {state !== 'room' && (
            <div className="vault-exterior" aria-hidden="true">
              <div className="vault-camera" onAnimationEnd={finishCamera}>
                <SafeDoor />
              </div>
            </div>
          )}
          <div className="vault-room" id={roomId} hidden={state === 'closed'} inert={state === 'opening'}>
            {state !== 'closed' && (
              <div className="vault-cabinet">
                <VaultDrawer title="Original OMC and OIME problems">
                  <p>I write original contest problems for OMC and OIME.</p>
                  {exhibits.length > 0 && (
                    <ul className="vault-exhibits" role="list">
                      {exhibits.map(({ src, alt, width, height, caption }) => (
                        <li key={src}>
                          <figure>
                            <a href={src} target="_blank" rel="noreferrer"><Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 720px) 85vw, 40vw" /></a>
                            {caption && <figcaption>{caption}</figcaption>}
                          </figure>
                        </li>
                      ))}
                    </ul>
                  )}
                </VaultDrawer>
                <VaultDrawer title="Ontario Competitive Mathematics Committee">
                  <p>I work with eight other setters on OMC and OIME for about 300 students across Ontario schools. I review solutions and consider each problem’s difficulty, placement, and accessibility. I also contribute alternate solutions and help improve the contest structure.</p>
                  <a className="experience-link" href="#ocmc">Problem Setter role <span aria-hidden="true">↑</span></a>
                </VaultDrawer>
                <VaultDrawer title="School Mathematics Club">
                  <p>I’m one of five co-heads in a club of about 60 members. We run weekly activities, prepare for CIMC, CSMC, and COMC, discuss olympiad problems, and run team contests inspired by HMMT Guts.</p>
                  <a className="experience-link" href="#math-club">School club role <span aria-hidden="true">↓</span></a>
                </VaultDrawer>
                <VaultDrawer title="Leading Aces Academy">
                  <p>I teach MCM 45, a mock AIME class of 8–15 students.</p>
                  <a className="experience-link" href="#classroom-title">Visit the classroom <span aria-hidden="true">↑</span></a>
                </VaultDrawer>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
