'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { useReducedMotion } from '../hooks/use-reduced-motion';

export function Reveal({ children, className, delay = 0, lift = false }: { children: ReactNode; className?: string; delay?: number; lift?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className} initial={false}
      whileInView={reduced ? undefined : { opacity: [.52, 1], ...(lift ? { y: [12, 0] } : {}) }}
      viewport={{ once: true, amount: .16 }} transition={{ duration: .6, delay }}>
      {children}
    </motion.div>
  );
}
