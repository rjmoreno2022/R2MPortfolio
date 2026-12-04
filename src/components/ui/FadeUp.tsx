'use client';

import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Contenedor animado sutil (16 px, 0.35 s) respetuoso con prefers-reduced-motion vía MotionConfig.
 */
export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
