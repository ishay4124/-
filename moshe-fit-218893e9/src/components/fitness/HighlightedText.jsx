import React from 'react';
import { motion } from 'framer-motion';

export default function HighlightedText({ children }) {
  return (
    <motion.span
      className="font-semibold"
      initial={{ color: '#E5E7EB' }}
      whileInView={{
        color: '#ef4444',
        transition: {
          duration: 0.6,
          ease: 'easeOut',
          delay: 0.4
        }
      }}
      viewport={{ once: true, margin: '-150px' }}
    >
      {children}
    </motion.span>
  );
}