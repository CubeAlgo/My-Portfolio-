'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { AirportScene } from './airport-scene';
import { useReducedMotion } from '../hooks/use-reduced-motion';

const flights = [
  'M-95 645C210 709 690 543 894 293S1146 69 1295 -62',
  'M-95 154C180 67 448 99 688 165S1063 275 1290 193',
  'M1300 526C1040 507 931 415 862 251S741 33 589 -102',
];

function Aircraft({ scale }: { scale: number }) {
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

export function Atmosphere({ sky, earth, ocean }: { sky: ReactNode; earth: ReactNode; ocean: ReactNode }) {
  const land = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const descent = useScroll({ target: land, offset: ['start end', 'start .18'] }).scrollYProgress;
  const dive = useScroll({ target: water, offset: ['start end', 'start .67'] }).scrollYProgress;
  const landOpacity = useTransform(() => Math.max(0, descent.get() * (1 - dive.get())));
  const landY = useTransform(descent, [0, 1], [105, 0]);
  const skyOpacity = useTransform(descent, [.2, 1], [1, 0]);
  const skyY = useTransform(descent, [0, 1], [0, -95]);
  const waterOpacity = useTransform(dive, [.15, 1], [0, 1]);
  const waterY = useTransform(dive, [0, 1], [115, 0]);
  const waterMask = useTransform(dive, [0, .6, 1], [
    'linear-gradient(transparent 65%, black 97%)',
    'linear-gradient(transparent 30%, black 74%)',
    'linear-gradient(transparent 0%, black 0%)',
  ]);
  const fishOpacity = useTransform(dive, [.68, .93], [0, 1]);

  return (
    <div className="atmosphere-world" data-static={reduced}>
      <div className="atmosphere-environment" aria-hidden="true">
        <div className="atmosphere-viewport">
          <motion.div className="sky-layer" style={reduced ? undefined : { opacity: skyOpacity, y: skyY }}>
            <div className="cloud cloud-near" />
            <div className="cloud cloud-far" />
            <div className="cloud cloud-bank" />
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              {flights.map((path, index) => (
                <g key={path}>
                  <path className="flight-path" fill="none" d={path} />
                  <g className={`sky-flight sky-flight-${index}`} style={{ offsetPath: `path('${path}')` }}>
                    <Aircraft scale={[.92, .48, .65][index]} />
                  </g>
                </g>
              ))}
            </svg>
          </motion.div>
          <motion.div className="land-layer" style={reduced ? undefined : { opacity: landOpacity, y: landY }}>
            <AirportScene />
          </motion.div>
          <motion.div className="ocean-layer" style={reduced ? undefined : { opacity: waterOpacity, y: waterY, maskImage: waterMask }}>
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              <g className="water-rays" fill="var(--water-light)">
                <path d="M110 0H147L705 780Z" opacity=".13"/><path d="M234 0H285L819 750Z" opacity=".09"/>
                <path d="M740 0H793L1131 695Z" opacity=".11"/><path d="M875 0H904L1250 571Z" opacity=".08"/>
              </g>
              <path className="water-current" d="M-70 78Q86 39 252 73T567 72T895 67T1275 58M-55 114Q86 75 252 109T567 108T895 103T1275 94" stroke="var(--water-light)" strokeWidth="2" fill="none" opacity=".2"/>
              <g className="water-particles" fill="var(--water-light)">
                {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 197 + 81) % 1200} cy={(i * 113 + 197) % 730} r={i % 4 === 0 ? 2 : 1} opacity={i % 4 === 0 ? '.6' : '.38'} />)}
              </g>
              <defs>
                <g id="ocean-fish">
                  <path d="M37 0Q15-15-13-6L-28-15-25 0-28 15-13 6Q15 15 37 0Z" fill="var(--fish-body)"/>
                  <path d="M7-8-3-14-12-6M6 7-3 12-12 6" fill="var(--fish-fin)"/>
                  <circle cx="24" cy="-2" r="1.5" fill="var(--fish-eye)"/>
                </g>
              </defs>
              <motion.g style={reduced ? undefined : { opacity: fishOpacity }}>
                <g className="water-fish water-fish-near" opacity=".57">
                  <use href="#ocean-fish" transform="translate(560 397) scale(.77)"/>
                  <use href="#ocean-fish" transform="translate(612 419) scale(.48)"/>
                  <use href="#ocean-fish" transform="translate(518 434) scale(.43)"/>
                </g>
                <g className="water-fish water-fish-far" opacity=".44">
                  <use href="#ocean-fish" transform="translate(541 529) scale(.34)"/>
                  <use href="#ocean-fish" transform="translate(605 546) scale(.42)"/>
                </g>
              </motion.g>
            </svg>
          </motion.div>
        </div>
      </div>
      <div className="atmosphere-content">
        <div className="sky-content">{sky}</div>
        <div className="land-content" ref={land}>{earth}</div>
        <div className="ocean-content" ref={water}>{ocean}</div>
      </div>
    </div>
  );
}
