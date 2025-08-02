import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const CinematicScalingSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // GSAP-style interpolation function
  const interpolate = useCallback((start, end, progress) => {
    return start + (end - start) * progress;
  }, []);

  // Optimized transforms with GSAP-level precision
  const containerWidth = useTransform(scrollYProgress, [0, 1], ["4vw", "90vw"]);
  const containerHeight = useTransform(scrollYProgress, [0, 1], ["4vh", "90vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["2rem", "2rem"]);
  const padding = useTransform(scrollYProgress, [0, 0.3], ["1.5rem", "0rem"]);

  // Enhanced opacity with GSAP-style easing
  const containerOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  
  // GSAP-level entrance animation
  const containerScale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const containerRotate = useTransform(scrollYProgress, [0, 0.4], [5, 0]);
  const containerBlur = useTransform(scrollYProgress, [0, 0.3], [10, 0]);

  // Transforms for the exiting text
  const textXRight = useTransform(scrollYProgress, [0.1, 1], ["0%", "200%"]);
  const textXLeft = useTransform(scrollYProgress, [0.1, 1], ["0%", "-200%"]);

  // Transforms for the entering text
  const enterTextOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const enterTextScale = useTransform(scrollYProgress, [0.5, 0.7], [0.9, 1]);

  // GSAP-style CSS with inline styles
  const sectionStyles = useMemo(() => ({
    width: "100vw",
    height: "200vh",
    position: "relative",
    overflow: "hidden",
    background: "transparent",
    WebkitTransform: "translateZ(0)",
    transform: "translateZ(0)",
    willChange: "scroll-position",
    contain: "layout style paint",
    transformStyle: "preserve-3d",
    backfaceVisibility: "hidden"
  }), []);

  const containerStyles = useMemo(() => ({
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    zIndex: 10,
    backgroundColor: "transparent",
    borderRadius: "2rem",
    boxShadow: "0 0 50px rgba(255, 255, 255, 0.3)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    // GSAP-level iOS optimizations
    WebkitTransform: "translate(-50%, -50%) translateZ(0)",
    WebkitBackfaceVisibility: "hidden",
    WebkitPerspective: "1000px",
    willChange: "transform, opacity, scale, filter",
    contain: "layout style paint",
    transformStyle: "preserve-3d",
    isolation: "isolate"
  }), []);

  const imageStyles = useMemo(() => ({
    objectFit: "cover",
    width: "100%",
    height: "100%",
    position: "absolute",
    top: "0",
    left: "0",
    filter: "brightness(0.9)",
    zIndex: 1,
    WebkitTransform: "translateZ(0)",
    WebkitBackfaceVisibility: "hidden",
    willChange: "transform",
    contain: "layout style",
    transformStyle: "preserve-3d"
  }), []);

  // GSAP-style performance optimization
  useEffect(() => {
    const container = containerRef.current;
    const section = sectionRef.current;
    
    if (!container || !section) return;

    // GSAP-style throttling with RAF
    let rafId = null;
    let lastScrollY = 0;
    let isScrolling = false;
    
    // GSAP-style scroll handler
    const handleScroll = () => {
      if (rafId) return;
      
      rafId = requestAnimationFrame(() => {
        const currentScrollY = window.pageYOffset;
        const delta = Math.abs(currentScrollY - lastScrollY);
        
        // GSAP-style delta threshold
        if (delta > 1) {
          isScrolling = true;
          // Force hardware acceleration
          container.style.transform = 'translateZ(0)';
          lastScrollY = currentScrollY;
        }
        
        rafId = null;
      });
    };

    // GSAP-style resize handler
    const handleResize = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      // Force reflow for stability
      container.offsetHeight;
    };
    
    // GSAP-style event listeners
    window.addEventListener('scroll', handleScroll, { 
      passive: true,
      capture: false 
    });
    
    window.addEventListener('resize', handleResize, { passive: true });
    
    // GSAP-style cleanup
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // GSAP-style memory optimization
  useEffect(() => {
    return () => {
      if (containerRef.current) {
        containerRef.current.style.transform = '';
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      style={sectionStyles}
    >
      {/* Exit Text - משה פיטנס */}
      <motion.div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center gap-4 md:gap-8 pointer-events-none"
      >
        <motion.h1 
          style={{ x: textXRight }} 
          className="text-4xl md:text-7xl font-bold text-white drop-shadow-2xl"
        >
          <span style={{ position: 'relative', transform: 'translateX(1.2rem)' }}>משה</span>
        </motion.h1>
        <motion.h1 
          style={{ x: textXLeft }} 
          className="text-4xl md:text-7xl font-bold drop-shadow-2xl"
        >
          <span className="text-red-500">פיטנס</span>
        </motion.h1>
      </motion.div>

      {/* Container that reveals the image inside it */}
      <motion.div
        ref={containerRef}
        style={{
          ...containerStyles,
          width: containerWidth,
          height: containerHeight,
          borderRadius,
          padding,
          opacity: containerOpacity,
          scale: containerScale,
          rotate: containerRotate,
          filter: `blur(${containerBlur}px)`
        }}
      >
        {/* Background Image inside container */}
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/195e6bb3c_IMG_4166.jpg"
          alt="Cinematic background"
          style={imageStyles}
        />
        
        {/* Enter Text */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          style={{ 
            opacity: enterTextOpacity, 
            scale: enterTextScale 
          }}
        >
          <h2 className="text-4xl md:text-7xl font-bold text-white text-center leading-tight drop-shadow-2xl">
            כוח.
            <br />
            יציבות.
            <br />
            התמדה.
          </h2>
        </motion.div>
      </motion.div>
      
      {/* Spacer div to allow scrolling */}
      <div style={{ height: "100vh" }} />
    </section>
  );
};

export default CinematicScalingSection;