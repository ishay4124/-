import React from 'react';
import { motion, useTransform } from 'framer-motion';
import HighlightedText from '@/components/fitness/HighlightedText';

const videoUrls = [
  "https://files.catbox.moe/nbqjyk.mp4",
  "https://files.catbox.moe/p7qusm.mp4",
  "https://files.catbox.moe/e5otsm.mp4",
  "https://files.catbox.moe/a8hi10.mp4"
];

export default function TimelineItem({ step, index, smoothProgress, parallaxIntensity }) {
  const isLeft = index % 2 === 0;

  const cardVariants = {
    hidden: { opacity: 0, x: isLeft ? -100 : 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const mobileCardVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const translateY = useTransform(smoothProgress, [0, 1], [-parallaxIntensity / 2, parallaxIntensity / 2]);
  const videoUrl = videoUrls[index % videoUrls.length];

  const renderDescription = (description) => {
    const parts = description.split(/(\*.*?\*)/g).filter(part => part);
    return parts.map((part, index) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        return <HighlightedText key={index}>{part.slice(1, -1)}</HighlightedText>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  const renderIcon = () => (
    <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center text-white shadow-lg">
      <step.icon className="w-7 h-7" />
    </div>
  );

  const renderMobileIcon = () => (
    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center text-white shadow-md">
      <step.icon className="w-6 h-6" />
    </div>
  );

  return (
    <div>
      <div className="hidden md:flex relative items-center">
        <div className="w-5/12 flex justify-start pl-2">
          {!isLeft && (
            <motion.div className="w-full" variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-200px' }} style={{ y: translateY }}>
              <div className="relative group">
                <div className="relative overflow-hidden p-8 rounded-3xl shadow-xl border border-white/20 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105 md:min-h-[380px]">
                  <video key={videoUrl} className="absolute top-0 left-0 w-full h-full object-cover z-0" src={videoUrl} autoPlay loop muted playsInline preload="metadata" />
                  <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10" />
                  <div className="relative z-20 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">{renderIcon()}<h3 className="text-2xl font-bold text-white">{step.title}</h3></div>
                    <p className="text-gray-200 leading-relaxed text-lg">{renderDescription(step.description)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
        <div className="w-1/6 flex-shrink-0"></div>
        <div className="w-5/12 flex justify-end pr-2">
          {isLeft && (
            <motion.div className="w-full" variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-200px' }} style={{ y: translateY }}>
              <div className="relative group">
                <div className="relative overflow-hidden p-8 rounded-3xl shadow-xl border border-white/20 transition-all duration-500 group-hover:shadow-2xl group-hover:scale-105 md:min-h-[380px]">
                  <video key={videoUrl} className="absolute top-0 left-0 w-full h-full object-cover z-0" src={videoUrl} autoPlay loop muted playsInline preload="metadata" />
                  <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10" />
                  <div className="relative z-20 h-full flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-6">{renderIcon()}<h3 className="text-2xl font-bold text-white">{step.title}</h3></div>
                    <p className="text-gray-200 leading-relaxed text-lg">{renderDescription(step.description)}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
      <div className="md:hidden relative">
        <motion.div className="mr-8" variants={mobileCardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} style={{ y: translateY }}>
          <div className="relative group">
            <div className="relative overflow-hidden p-4 rounded-2xl shadow-lg border border-white/20 min-h-[370px]">
              <video key={videoUrl} className="absolute top-0 left-0 w-full h-full object-cover z-0" src={videoUrl} autoPlay loop muted playsInline preload="metadata" />
              <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10" />
              <div className="relative z-20">
                <div className="flex items-start gap-4 mb-4">
                  {renderMobileIcon()}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-200 leading-relaxed">{renderDescription(step.description)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}