'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/use-reduced-motion';

const aircraft = 'M0-15C1-15 2-13 2-10L2-3 14 5V7L2 4 2 11 6 14V15L0 14-6 15V14L-2 11-2 4-14 7V5L-2-3-2-10C-2-13-1-15 0-15Z';
const flights = [
  'M-70 645C210 709 690 543 894 293S1146 69 1265 -32',
  'M-65 154C180 67 448 99 688 165S1063 275 1250 193',
  'M1270 526C1040 507 931 415 862 251S741 33 589 -62',
];
const fish = 'M-38 0Q-16-16 13-6L28-15 25 0 28 15 13 6Q-16 16-38 0Z';

export function Atmosphere({ sky, earth, ocean }: { sky: ReactNode; earth: ReactNode; ocean: ReactNode }) {
  const land = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const descent = useScroll({ target: land, offset: ['start end', 'start .18'] }).scrollYProgress;
  const dive = useScroll({ target: water, offset: ['start end', 'start .28'] }).scrollYProgress;
  const landOpacity = useTransform(descent, [.05, 1], [0, 1]);
  const landY = useTransform(descent, [0, 1], [105, 0]);
  const skyOpacity = useTransform(descent, [.2, 1], [1, 0]);
  const skyY = useTransform(descent, [0, 1], [0, -95]);
  const waterOpacity = useTransform(dive, [.05, 1], [0, 1]);
  const waterY = useTransform(dive, [0, 1], [115, 0]);
  const waterMask = useTransform(dive, [0, .6, 1], [
    'linear-gradient(transparent, black 150px)',
    'linear-gradient(transparent, black 100px)',
    'linear-gradient(transparent, black 0px)',
  ]);

  return (
    <div className="atmosphere-world">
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
                    <path d={aircraft} transform={`rotate(90) scale(${[1.05, .58, .76][index]})`} />
                  </g>
                </g>
              ))}
            </svg>
          </motion.div>
          <motion.div className="land-layer" style={reduced ? undefined : { opacity: landOpacity, y: landY }}>
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              <path d="M-50 237Q170 174 374 283T759 296Q1015 114 1250 223V800H-50Z" fill="#c6d0ae"/>
              <path d="M-50 344Q159 321 331 416T701 389Q990 208 1250 347V800H-50Z" fill="#b3c39f"/>
              <path d="M-60 693Q268 572 363 673T711 614Q961 447 1240 575V800H-60Z" fill="#9eb99b"/>
              <path d="M-50 562Q270 474 460 522T820 468Q1014 365 1230 417" fill="none" stroke="#edf0d6" strokeWidth="13" opacity=".8"/>
              <g fill="none" stroke="#506c52" opacity=".24" strokeWidth="1.5">
                <path d="M-90 719Q244 599 387 709T762 657Q1009 520 1260 601M-90 745Q244 625 387 735T762 683Q1009 546 1260 627M-90 771Q244 651 387 761T762 709Q1009 572 1260 653"/>
              </g>
            </svg>
          </motion.div>
          <motion.div className="ocean-layer" style={reduced ? undefined : { opacity: waterOpacity, y: waterY, maskImage: waterMask }}>
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              <g className="water-rays" fill="#b8dbdb">
                <path d="M110 0H147L705 780Z" opacity=".13"/><path d="M234 0H285L819 750Z" opacity=".09"/>
                <path d="M740 0H793L1131 695Z" opacity=".11"/><path d="M875 0H904L1250 571Z" opacity=".08"/>
              </g>
              <path className="water-current" d="M-70 78Q86 39 252 73T567 72T895 67T1275 58M-55 114Q86 75 252 109T567 108T895 103T1275 94" stroke="#a9d8d6" strokeWidth="2" fill="none" opacity=".2"/>
              <g className="water-particles" fill="#c1dfdf">
                {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(i * 197 + 81) % 1200} cy={(i * 113 + 197) % 730} r={i % 4 === 0 ? 2 : 1} opacity={i % 4 === 0 ? '.6' : '.38'} />)}
              </g>
              <g className="water-fish" fill="#081d32" opacity=".57">
                <use href="#ocean-fish" transform="translate(963 284) scale(.8)"/>
                <use href="#ocean-fish" transform="translate(1018 304) scale(.48)"/>
                <use href="#ocean-fish" transform="translate(927 329) scale(.43)"/>
                <use href="#ocean-fish" transform="translate(1091 273) scale(.55)"/>
              </g>
              <defs><path id="ocean-fish" d={fish} /></defs>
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
