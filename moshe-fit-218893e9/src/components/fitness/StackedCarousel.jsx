import React, { useRef, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useIsMobile } from "@/components/hooks/useIsMobile";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";

const StackedCarousel = ({ items, autoRotate = true, rotateInterval = 5000, cardHeight = 450, isInView, }) => {
  const [active, setActive] = useState(0);
  const carouselRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [sliderPosition, setSliderPosition] = useState(0);
  const isMobile = useIsMobile();
  const minSwipeDistance = 50;

  useEffect(() => {
    if (autoRotate && !isHovering) {
      const interval = setInterval(() => {
        setActive((prev) => (prev + 1) % items.length);
      }, rotateInterval);
      return () => clearInterval(interval);
    }
  }, [isHovering, autoRotate, rotateInterval, items.length]);
  
  const onTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(null);
  };
  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) setActive((prev) => (prev + 1) % items.length);
    else if (distance < -minSwipeDistance) setActive((prev) => (prev - 1 + items.length) % items.length);
  };

  const getCardAnimationClass = (index) => {
    const totalItems = items.length;
    if (index === active) return "scale-100 opacity-100 z-20";
    if (index === (active + 1) % totalItems) return "translate-x-[40%] scale-95 opacity-60 z-10";
    if (index === (active - 1 + totalItems) % totalItems) return "translate-x-[-40%] scale-95 opacity-60 z-10";
    return "scale-90 opacity-0 translate-x-0";
  };

  const handleSliderPositionChange = (position) => setSliderPosition(position);
  
  return (
    <div className="w-full mx-auto">
      <div
        className="relative overflow-hidden h-[500px]"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        ref={carouselRef}
      >
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
          {items.map((item, index) => {
            const isCardActive = index === active;
            const prefix = sliderPosition > 50 ? "לפני" : "אחרי";
            
            return (
              <div key={item.id} className={`absolute w-full max-w-xs sm:max-w-sm transform transition-all duration-500 ${getCardAnimationClass(index)}`}>
                <Card className={`overflow-hidden bg-white h-[${cardHeight}px] border shadow-lg hover:shadow-xl flex flex-col`}>
                  <div className="relative h-3/5 overflow-hidden">
                    <BeforeAfterSlider 
                      beforeImage={item.beforeImage || item.imageUrl}
                      afterImage={item.afterImage || item.imageUrl}
                      isInCarouselView={isInView && isCardActive}
                      onSliderPositionChange={isCardActive ? handleSliderPositionChange : null}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
                    <div className="absolute bottom-0 left-0 right-0 z-10 text-center text-white p-4">
                      <h3 className="text-xl font-bold mb-1 h-8 flex justify-center items-baseline gap-2">
                        {isCardActive ? (
                          <>
                            <AnimatePresence mode="wait">
                              <motion.span key={prefix} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, scale: 1.1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25, ease: 'easeOut' }} className="inline-block bg-gradient-to-r from-red-400 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(255,150,150,0.6)]">
                                {prefix}
                              </motion.span>
                            </AnimatePresence>
                            <span className="opacity-90">- {item.name}</span>
                          </>
                        ) : (
                          <span>{item.name}</span>
                        )}
                      </h3>
                      <div className="w-12 h-0.5 bg-red-400 mx-auto mb-2" />
                      <p className="text-sm">{item.achievement}</p>
                    </div>
                  </div>
                  <CardContent className="p-4 flex flex-col flex-grow text-center">
                    <p className="text-gray-700 text-base leading-relaxed mb-4">{item.description}</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {item.tags.map((tag, idx) => (<span key={idx} className="px-2 py-1 bg-red-50 text-red-800 rounded-full text-xs font-semibold border border-red-100">{tag}</span>))}
                    </div>
                    <div className="flex-grow" />
                    {item.trainingDuration && (
                      <div className="mt-4">
                        <div className="relative bg-red-500 text-white font-bold px-6 py-3 rounded-full shadow-2xl border border-red-600 text-lg backdrop-blur-sm overflow-hidden">
                          <span className="relative z-10">בליווי אישי של {item.trainingDuration}</span>
                          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" animate={{ x: ['-100%', '200%'] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5, ease: "easeInOut" }} style={{ width: '100%', height: '100%' }} />
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
        {!isMobile && (
          <>
            <button className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-gray-600 hover:bg-white z-30 shadow-md transition-all hover:scale-110" onClick={() => setActive((prev) => (prev - 1 + items.length) % items.length)} aria-label="Previous"><ChevronLeft className="w-5 h-5" /></button>
            <button className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center text-gray-600 hover:bg-white z-30 shadow-md transition-all hover:scale-110" onClick={() => setActive((prev) => (prev + 1) % items.length)} aria-label="Next"><ChevronRight className="w-5 h-5" /></button>
          </>
        )}
        <div className="absolute bottom-1 left-0 right-0 flex justify-center items-center gap-3 z-30">
          {items.map((_, idx) => (<button key={idx} className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${active === idx ? "bg-red-500 w-6" : "bg-gray-300 hover:bg-gray-400"}`} onClick={() => setActive(idx)} aria-label={`Go to item ${idx + 1}`} />))}
        </div>
      </div>
    </div>
  );
};
export default StackedCarousel;