import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, animate, useTransform } from 'framer-motion';
import { Hand } from 'lucide-react';

export default function BeforeAfterSlider({ beforeImage, afterImage, beforeLabel = "לפני", afterLabel = "אחרי", isInCarouselView, onSliderPositionChange }) {
  const [isDragging, setIsDragging] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [isAutoAnimating, setIsAutoAnimating] = useState(false);
  
  const sliderPositionMV = useMotionValue(0);

  useEffect(() => {
    const unsubscribe = sliderPositionMV.onChange((latest) => {
      if (onSliderPositionChange) onSliderPositionChange(latest);
    });
    return () => unsubscribe();
  }, [sliderPositionMV, onSliderPositionChange]);

  useEffect(() => {
    if (!isInCarouselView) {
      setHasAnimated(false);
      setIsAutoAnimating(false);
      sliderPositionMV.stop();
      sliderPositionMV.set(0);
    }
  }, [isInCarouselView, sliderPositionMV]);

  useEffect(() => {
    let controls;
    if (isInCarouselView && !hasAnimated) {
      const timer = setTimeout(() => {
        setIsAutoAnimating(true);
        controls = animate(sliderPositionMV, [0, 100, 10], {
          duration: 4, ease: "easeInOut", times: [0, 0.6, 1],
          onComplete: () => { setIsAutoAnimating(false); setHasAnimated(true); }
        });
      }, 700);
      return () => { clearTimeout(timer); if (controls) controls.stop(); };
    }
  }, [isInCarouselView, hasAnimated, sliderPositionMV]);

  const handleInteractionStart = (e) => {
    if (isAutoAnimating) {
      sliderPositionMV.stop();
      setIsAutoAnimating(false);
      setHasAnimated(true);
    }
    setIsDragging(true);
    if (e.type === 'touchstart') e.stopPropagation();
  };
  
  const handleInteractionEnd = (e) => {
    setIsDragging(false);
    if (e.type === 'touchend') e.stopPropagation();
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.type.includes('touch') ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    sliderPositionMV.set(Math.max(0, Math.min(100, percentage)));
  };

  const clipPath = useTransform(sliderPositionMV, (value) => `inset(0 ${100 - value}% 0 0)`);
  const left = useTransform(sliderPositionMV, (value) => `${value}%`);

  return (
    <div className="relative w-full h-full overflow-hidden cursor-ew-resize select-none" onMouseDown={handleInteractionStart} onMouseMove={handlePointerMove} onMouseUp={handleInteractionEnd} onMouseLeave={handleInteractionEnd} onTouchStart={handleInteractionStart} onTouchMove={handlePointerMove} onTouchEnd={handleInteractionEnd} style={{ touchAction: 'none' }}>
      <img src={afterImage} alt={afterLabel} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
      <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
        <img src={beforeImage} alt={beforeLabel} className="w-full h-full object-cover" draggable={false} />
      </motion.div>
      <motion.div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none" style={{ left, transform: 'translateX(-50%)' }}>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-lg border-2 border-red-500 flex items-center justify-center cursor-ew-resize">
           <motion.div className="text-red-500" animate={isAutoAnimating ? { scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] } : { scale: 1, rotate: 0 }} transition={isAutoAnimating ? { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}>
              <Hand className="w-4 h-4" />
           </motion.div>
        </div>
      </motion.div>
    </div>
  );
}