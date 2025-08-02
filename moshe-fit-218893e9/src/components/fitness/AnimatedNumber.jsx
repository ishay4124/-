import React, { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

function AnimatedNumber({ to, isInView, duration = 1.5 }) {
  const nodeRef = useRef();

  useEffect(() => {
    if (isInView) {
      const node = nodeRef.current;
      const controls = animate(0, to, {
        duration: duration,
        ease: "easeOut",
        onUpdate(value) {
          if (node) {
            node.textContent = Math.round(value);
          }
        }
      });
      return () => controls.stop();
    }
  }, [to, isInView, duration]);

  return <span ref={nodeRef}>0</span>;
}

export default AnimatedNumber;