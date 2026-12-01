import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT_TRIGGER = {
  once: true,
  amount: 0.01 as const,
  margin: '0px 0px 100px 0px',
};

interface FadeInOnLoadProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const FadeInOnLoad: React.FC<FadeInOnLoadProps> = ({
  children,
  delay = 0,
  y = 12,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  y = 14,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_TRIGGER}
      transition={{ duration: 0.4, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScrollShowcaseProps {
  children: React.ReactNode;
  className?: string;
}

export const ScrollShowcase: React.FC<ScrollShowcaseProps> = ({
  children,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12]);
  const scale = useTransform(scrollYProgress, [0, 0.35, 1], [0.988, 1, 1]);

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_TRIGGER}
        transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        style={{ y, scale }}
      >
        {children}
      </motion.div>
    </div>
  );
};
