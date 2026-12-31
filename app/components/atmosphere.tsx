'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/use-reduced-motion';

const aircraft = 'M0-15C1-15 2-13 2-10L2-3 14 5V7L2 4 2 11 6 14V15L0 14-6 15V14L-2 11-2 4-14 7V5L-2-3-2-10C-2-13-1-15 0-15Z';
const stars = [[85, 565], [153, 306], [240, 674], [317, 466], [398, 596], [474, 387], [553, 522], [612, 708], [699, 306], [758, 602], [843, 412], [888, 690], [941, 496], [1012, 345], [1081, 455], [1137, 640]];

export function Atmosphere({ children }: { children: ReactNode }) {
  const world = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: world, offset: ['start start', 'end end'] });
  const skyOpacity = useTransform(scrollYProgress, [0, .35, .82], [1, .68, 0]);
  const skyY = useTransform(scrollYProgress, [0, 1], [0, 155]);
  const spaceOpacity = useTransform(scrollYProgress, [.34, .72, 1], [0, .35, .82]);
  const spaceY = useTransform(scrollYProgress, [0, 1], [-50, 0]);

  return (
    <div className="atmosphere-world" ref={world}>
      <div className="atmosphere-environment" aria-hidden="true">
        <div className="atmosphere-viewport">
          <motion.div className="sky-layer" style={reduced ? undefined : { opacity: skyOpacity, y: skyY }}>
            <div className="cloud cloud-near" />
            <div className="cloud cloud-far" />
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              <g className="flight-path" fill="none">
                <path d="M-65 654C196 781 676 627 971 348s241-387 119-378M743 662C959 600 1093 515 1221 325" />
                <path d="M1125 102h14m-9 24h9m-14 24h14m-9 24h9m-14 24h14m-9 24h9m-14 24h14" />
              </g>
              <g transform="translate(986 98) rotate(34) scale(.74)"><path className="aircraft aircraft-near" d={aircraft} /></g>
              <g transform="translate(732 360) rotate(21) scale(.42)"><path className="aircraft aircraft-far" d={aircraft} /></g>
              <g transform="translate(400 74) rotate(57) scale(.51)"><path className="aircraft aircraft-far" d={aircraft} /></g>
            </svg>
          </motion.div>
          <motion.div className="space-layer" style={reduced ? undefined : { opacity: spaceOpacity, y: spaceY }}>
            <svg viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">
              <g fill="currentColor">
                {stars.map(([cx, cy], index) => <circle key={cx} cx={cx} cy={cy} r={index % 4 === 0 ? 1.65 : .85} />)}
              </g>
              <g fill="none" stroke="currentColor" strokeWidth=".8" opacity=".48">
                <ellipse cx="903" cy="626" rx="280" ry="74" transform="rotate(-17 903 626)" />
                <ellipse cx="903" cy="626" rx="228" ry="50" transform="rotate(-17 903 626)" strokeDasharray="2 7" />
                <circle cx="903" cy="626" r="23" />
                <path d="M762 540v10m-5-5h10M1084 680v12m-6-6h12" />
              </g>
            </svg>
          </motion.div>
        </div>
      </div>
      <div className="atmosphere-content">{children}</div>
    </div>
  );
}
