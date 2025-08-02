
import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Button } from '@/components/ui/button';
import AnimatedNumber from '@/components/fitness/AnimatedNumber';
import { Send, Star, ArrowDown } from 'lucide-react';

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [startCounting, setStartCounting] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setStartCounting(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  return (
    <div ref={ref} className="container mx-auto px-6 text-center relative z-10">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <motion.div variants={itemVariants} className="mb-12 md:translate-y-0 -translate-y-32">
          <div className="relative">
            <p className="text-2xl md:text-3xl text-white font-medium tracking-[0.3em] uppercase mb-2">
              <span className="relative inline-block px-2">
                <span className="bg-gradient-to-r from-white via-red-300 to-white bg-clip-text text-transparent drop-shadow-2xl">
                  משה פיטנס
                </span>
                <span className="absolute -bottom-3 left-0 right-0 h-4">
                    <svg viewBox="0 0 100 10" className="w-full h-auto" preserveAspectRatio="none">
                        <motion.path
                            d="M 5 5 Q 50 -2, 95 5"
                            stroke="#ef4444"
                            strokeWidth="1.5"
                            fill="transparent"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={isInView ? { pathLength: 1, opacity: 0.8 } : {}}
                            transition={{ duration: 0.8, ease: "easeInOut", delay: 0.8 }}
                        />
                    </svg>
                </span>
              </span>
              <span className="mx-4 text-red-400 font-bold text-3xl md:text-4xl drop-shadow-lg">
                //
              </span>
              <span className="bg-gradient-to-r from-white via-red-300 to-white bg-clip-text text-transparent drop-shadow-2xl">
                איתך בכל הדרך
              </span>
            </p>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-[32px] sm:text-5xl md:text-7xl font-bold mb-6 leading-tight text-white drop-shadow-lg md:translate-y-0 translate-y-2.5"
        >
          אני פה כדי שתצליח{' '}
          <span className="bg-gradient-to-r from-red-400 to-red-500 bg-clip-text text-transparent">
            באמת
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed drop-shadow-md"
        >
          בלי קלישאות, בלי קיצורי דרך.
          <br className="hidden sm:block" />
          תוכנית אישית, ליווי צמוד,{' '}
          <span className="relative inline-block">
              <span className="text-red-300 font-semibold">תוצאה שאתה מרגיש</span>
              <motion.span
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-400"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.6, ease: 'easeOut', delay: 1.2 }}
                  style={{ originX: 0 }}
              />
          </span>.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-8 mb-10"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-red-400 mb-1 drop-shadow-md">
              <AnimatedNumber to={500} isInView={startCounting} duration={1.8} />+
            </div>
            <div className="text-sm text-white/80">לקוחות מרוצים</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-400 mb-1 drop-shadow-md">
              <AnimatedNumber to={10} isInView={startCounting} duration={1.8} />+
            </div>
            <div className="text-sm text-white/80">שנות ניסיון</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-red-400 mb-1 drop-shadow-md">
              <AnimatedNumber to={100} isInView={startCounting} duration={1.8} />%
            </div>
            <div className="text-sm text-white/80">שיעור הצלחה</div>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="#contact-form">
              <Button
                size="lg"
                variant="outline"
                className="bg-red-500/20 hover:bg-red-500/40 text-white font-extrabold px-12 py-6 rounded-full shadow-2xl border-red-400/30 hover:border-red-400/50 text-lg transition-colors duration-300"
                style={{ borderRadius: '50px' }}
              >
                <Send className="w-5 h-5 ml-2" />
                צור קשר
              </Button>
            </a>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <a href="#process-section">
              <Button
                size="lg"
                variant="outline"
                className="bg-red-500/20 hover:bg-red-500/40 text-white font-extrabold px-12 py-6 rounded-full shadow-2xl border-red-400/30 hover:border-red-400/50 text-lg transition-colors duration-300"
                style={{ borderRadius: '50px' }}
              >
                <Star className="w-5 h-5 ml-2" />
                צפה בתהליך שלנו
              </Button>
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex justify-center"
        >
          <a href="#success-carousel" className="cursor-pointer group">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-white/70 text-sm font-medium group-hover:text-white/90 transition-colors">
                גלול למטה
              </span>
              <ArrowDown className="w-6 h-6 text-white/70 group-hover:text-white/90 transition-colors" />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}
