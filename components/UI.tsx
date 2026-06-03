import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SectionProps } from '../types';

export const Section: React.FC<SectionProps> = ({ children, className = "", id }) => {
  return (
    <section id={id} className={`relative py-24 md:py-32 overflow-hidden ${className}`}>
      {children}
    </section>
  );
};

export const FadeIn: React.FC<{ children: React.ReactNode, delay?: number, className?: string, direction?: 'up' | 'down' | 'left' | 'right' }> = ({ 
  children, 
  delay = 0, 
  className = "", 
  direction = 'up' 
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const directionOffset = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directionOffset[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const Button: React.FC<{ children: React.ReactNode; variant?: 'primary' | 'outline'; onClick?: () => void }> = ({ 
  children, 
  variant = 'primary',
  onClick 
}) => {
  const baseClasses = "px-8 py-3 rounded-full text-lg font-medium tracking-wide transition-all duration-300 transform hover:scale-105 active:scale-95";
  const variants = {
    primary: "bg-nature-700 text-white hover:bg-nature-800 shadow-lg shadow-nature-700/20",
    outline: "border-2 border-nature-700 text-nature-800 dark:text-nature-200 hover:bg-nature-50 dark:hover:bg-forest-900/50"
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
};
