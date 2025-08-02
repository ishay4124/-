import React, { useEffect, useRef, useState } from "react";
import { CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "../hooks/useIsMobile";

const defaultBackgrounds = [
  "https://images.pexels.com/photos/6985136/pexels-photo-6985136.jpeg",
  "https://images.pexels.com/photos/6985128/pexels-photo-6985128.jpeg",
  "https://images.pexels.com/photos/2847648/pexels-photo-2847648.jpeg",
];

const ScrollStack = ({
  cards,
  backgroundColor = "bg-white", // This prop will now be overridden by the hardcoded 'bg-transparent' in the main wrapper div.
  cardHeight = "65vh",
  animationDuration = "0s", // ביטול אנימציות - תגובה מיידית
  sectionHeightMultiplier = 3,
  intersectionThreshold = 0.1,
  className = "",
  showDynamicText = false,
}) => {
  const scrollableSectionRef = useRef(null);
  const sectionRef = useRef(null);
  const cardsContainerRef = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isMobile = useIsMobile();
  const ticking = useRef(false);
  const cardCount = Math.min(cards.length, 5);

  const cardStyle = {
    height: cardHeight,
    maxHeight: "580px",
    width: "320px",
    maxWidth: "320px",
    borderRadius: "24px",
    transition: "none", // ביטול כל האנימציות
    willChange: "transform",
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsIntersecting(entry.isIntersecting);
      },
      { threshold: intersectionThreshold }
    );

    const currentSectionRef = sectionRef.current;
    if (currentSectionRef) {
      observer.observe(currentSectionRef);
    }

    const handleScroll = () => {
      if (!ticking.current) {
        requestAnimationFrame(() => {
          if (!currentSectionRef || !cardsContainerRef.current) return;

          let sectionRect, viewportHeight, sectionTop, sectionHeight, scrollableDistance;

          if (isMobile) {
            sectionRect = currentSectionRef.getBoundingClientRect();
            viewportHeight = window.innerHeight;
            sectionTop = sectionRect.top;
            sectionHeight = currentSectionRef.offsetHeight;
            
            let progress = 0;
            if (sectionTop <= 0) {
              progress = Math.min(Math.abs(sectionTop) / (sectionHeight - viewportHeight), 1);
            }

            // הגדרת אזור פעולה - האנימציה מתחילה רק ב-15% מהגלילה
            const activationThreshold = 0.15;
            let adjustedProgress = 0;
            
            if (progress > activationThreshold) {
              // מיפוי של 15%-100% ל-0%-100%
              adjustedProgress = (progress - activationThreshold) / (1 - activationThreshold);
            }

            setScrollProgress(adjustedProgress);

            // חישוב הכרטיס הפעיל בהתאם לגלילה המתואמת
            const progressPerCard = 1 / cardCount;
            let newActiveIndex = Math.floor(adjustedProgress / progressPerCard);
            newActiveIndex = Math.min(newActiveIndex, cardCount - 1);
            setActiveCardIndex(newActiveIndex);

          } else {
            // בדסקטופ - הפחתת יחס הגלילה
            sectionRect = currentSectionRef.getBoundingClientRect();
            const parentRect = scrollableSectionRef.current?.getBoundingClientRect();
            viewportHeight = parentRect?.height ?? window.innerHeight;
            sectionTop = sectionRect.top - (parentRect?.top ?? 0);
            sectionHeight = currentSectionRef.offsetHeight;
            scrollableDistance = sectionHeight - viewportHeight;

            let progress = 0;
            if (sectionTop <= 0 && Math.abs(sectionTop) <= scrollableDistance) {
              progress = Math.abs(sectionTop) / scrollableDistance;
            } else if (sectionTop <= 0) {
              progress = 1;
            }

            // הפחתת יחס הגלילה - הכרטיסים יתחלפו לאט יותר
            const scrollSensitivity = 0.4; // יחס גלילה נמוך יותר (0.4 במקום 1)
            progress = progress * scrollSensitivity;

            // הגדרת אזור פעולה - האנימציה מתחילה רק ב-15% מהגלילה
            const activationThreshold = 0.15 * scrollSensitivity;
            let adjustedProgress = 0;
            
            if (progress > activationThreshold) {
              // מיפוי של 15%-100% ל-0%-100%
              adjustedProgress = (progress - activationThreshold) / ((1 * scrollSensitivity) - activationThreshold);
              adjustedProgress = Math.min(adjustedProgress, 1); // וודא שלא חורג מ-1
            }

            setScrollProgress(adjustedProgress);

            // חישוב הכרטיס הפעיל בהתאם לגלילה המתואמת
            const progressPerCard = 1 / cardCount;
            let newActiveIndex = Math.floor(adjustedProgress / progressPerCard);
            newActiveIndex = Math.min(newActiveIndex, cardCount - 1);
            setActiveCardIndex(newActiveIndex);
          }

          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    if (isMobile) {
      window.addEventListener("scroll", handleScroll, { passive: true });
    } else {
      const scrollElement = scrollableSectionRef.current;
      scrollElement?.addEventListener("scroll", handleScroll, { passive: true });
    }
    
    handleScroll();

    return () => {
      if (isMobile) {
        window.removeEventListener("scroll", handleScroll);
      } else {
        const scrollElement = scrollableSectionRef.current;
        scrollElement?.removeEventListener("scroll", handleScroll);
      }
      if (currentSectionRef) observer.unobserve(currentSectionRef);
    };
  }, [cardCount, sectionHeightMultiplier, intersectionThreshold, isMobile]);

  const getCardTransform = (index) => {
    const scale = 0.88 + index * 0.03;
    const endY = 0 - index * 25; // Final position in the stack (lifted up)
    
    const zIndex = 10 + index * 5;

    if (index === 0) {
      return {
        transform: `translateY(${endY}px) scale(${scale})`,
        opacity: 1,
        zIndex: zIndex,
        pointerEvents: "auto",
      };
    }

    const denominator = cardCount > 1 ? (cardCount - 1) : 1;
    const cardStartProgress = (index - 1) / denominator;
    const cardEndProgress = index / denominator;
    
    let cardProgress = 0;
    if (scrollProgress >= cardStartProgress) {
      if (scrollProgress >= cardEndProgress) {
        cardProgress = 1;
      } else {
        const progressRange = cardEndProgress - cardStartProgress;
        cardProgress = progressRange > 0 ? (scrollProgress - cardStartProgress) / progressRange : 0;
      }
    }

    const startY = 600; // Start position below viewport
    const translateY = startY - (cardProgress * (startY - endY));
    
    const opacity = scrollProgress >= cardStartProgress ? 1 : 0;

    return {
      transform: `translateY(${translateY}px) scale(${scale})`,
      opacity: opacity,
      zIndex: zIndex,
      pointerEvents: opacity > 0 ? "auto" : "none",
    };
  };

  const mobileTexts = [
    { title: "ניסיון מוכח של 10+ שנים", subtitle: "מאות לקוחות מרוצים ותוצאות שמדברות בעד עצמן", highlight: "מוכח" },
    { title: "התאמה אישית מלאה", subtitle: "תכנית מותאמת אישית בדיוק בשבילך", highlight: "אישית" },
    { title: "ליווי וזמינות מלאה", subtitle: "תמיכה ומוטיבציה בכל הדרך", highlight: "צמוד" },
    { title: "גישה מנצחת לטווח ארוך", subtitle: "שינוי הרגלים ומנטליות מנצחת", highlight: "אמיתיות" }
  ];

  // Get active card's text content
  const activeCard = cards[activeCardIndex];
  const activeTextContent = activeCard?.textContent;

  return (
    <section
      ref={scrollableSectionRef}
      className={`relative w-full ${
        isMobile 
          ? 'overflow-visible'
          : 'max-h-screen overflow-y-scroll scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-300'
      }`}
    >
      <div
        ref={sectionRef}
        className={`relative`}
        style={{ 
          height: isMobile 
            ? `${sectionHeightMultiplier * 120}vh`
            : `${sectionHeightMultiplier * 85}vh` 
        }}
      >
        <div
          className={`${
            isMobile 
              ? 'sticky top-0'
              : 'sticky top-0' 
          } w-full ${isMobile ? 'h-[100vh]' : 'h-[80vh]'} flex items-center justify-center overflow-hidden bg-transparent`}
        >
          <div className="container mx-auto px-6 h-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center h-full">
              
              {/* Dynamic Text Content - Desktop Only */}
              {showDynamicText && (
                <div className="space-y-8 order-1 lg:order-1 hidden lg:block relative -translate-y-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCardIndex}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="space-y-6 border border-red-400 rounded-lg p-6 relative"
                    >
                      <h3 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                        {typeof activeTextContent?.title === 'object' && activeTextContent.title !== null ? (
                          <>
                            {activeTextContent.title.before}
                            <span className="relative inline-block pb-2">
                              {activeTextContent.title.highlighted}
                              <motion.span
                                className="absolute bottom-0 left-0 right-0 h-1 bg-red-500 rounded-full"
                                initial={{ scaleX: 0 }}
                                animate={isIntersecting && (activeCardIndex === 0 || activeCardIndex === 1 || activeCardIndex === 2 || activeCardIndex === 3) ? { scaleX: 1 } : { scaleX: 0 }}
                                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                                style={{ originX: 'right' }} 
                              />
                            </span>
                            {activeTextContent.title.after}
                          </>
                        ) : (
                          activeTextContent?.title || "למה אני יכול לעזור לך להצליח?"
                        )}
                      </h3>
                      
                      <p className="text-xl text-gray-600 leading-relaxed">
                        {activeTextContent?.description || "ניסיון, מקצועיות ומחויבות אישית לתוצאות שלך"}
                      </p>

                      {activeTextContent?.highlights && (
                        <div className="space-y-4">
                          {activeTextContent.highlights.map((highlight, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.4, delay: 0.1 * index }}
                              className="flex items-start gap-3"
                            >
                              <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                              <p className="text-gray-700 font-medium">{highlight}</p>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {/* Lottie Animation positioned inside the text box */}
                      <AnimatePresence>
                        {activeCardIndex === 0 && isIntersecting && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.7, x: -50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.7, x: -50 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute top-1/2 left-20 transform -translate-y-1/2 translate-y-20 pointer-events-none"
                          >
                            <dotlottie-wc
                              src="https://lottie.host/36511c2c-ee01-4913-bb01-876d4fcbe0bc/iy1MipM4Ox.lottie"
                              style={{ width: '200px', height: '200px' }}
                              speed="1"
                              autoplay
                            ></dotlottie-wc>
                          </motion.div>
                        )}
                        {activeCardIndex === 1 && isIntersecting && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.7, x: -50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.7, x: -50 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute top-1/2 left-20 transform -translate-y-1/2 translate-y-20 pointer-events-none"
                          >
                            <dotlottie-wc
                              src="https://lottie.host/8a08954f-33dd-4f2d-bd43-a1b9e7141436/OC3vAyLN8K.lottie"
                              style={{ width: '200px', height: '200px', background: 'transparent' }}
                              speed="1"
                              autoplay
                              loop
                            ></dotlottie-wc>
                          </motion.div>
                        )}
                        {activeCardIndex === 2 && isIntersecting && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.7, x: -50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.7, x: -50 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute top-[calc(50%-30px)] left-20 transform -translate-y-1/2 pointer-events-none"
                          >
                            <dotlottie-wc
                              src="https://lottie.host/39aa0095-576d-46c5-88f8-b687737326aa/HbcXAs4UQG.lottie"
                              style={{ width: '200px', height: '200px', background: 'transparent' }}
                              speed="1"
                              autoplay
                              loop
                            ></dotlottie-wc>
                          </motion.div>
                        )}
                        {activeCardIndex === 3 && isIntersecting && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.7, x: -50 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.7, x: -50 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="absolute top-1/2 left-20 transform -translate-y-1/2 translate-y-20 pointer-events-none"
                          >
                            <dotlottie-wc
                              src="https://lottie.host/d978a766-584d-41a0-8729-ffbb0a4d4dd8/Fkb0Aa9CUL.lottie"
                              style={{ width: '200px', height: '200px', background: 'transparent' }}
                              speed="1"
                              autoplay
                            ></dotlottie-wc>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* Static Text Content - Desktop Only (when showDynamicText is false) */}
              {!showDynamicText && (
                <div className="space-y-8 order-1 lg:order-1 hidden lg:block">
                  <h3 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                    למה אני יכול לעזור לך להצליח?
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">ניסיון מוכח של 10+ שנים</h4>
                        <p className="text-gray-600">אלפי שעות של אימונים, מאות לקוחות מרוצים, ותוצאות שמדברות עד עצמן.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">התאמה אישית מלאה</h4>
                        <p className="text-gray-600">כל תכנית נבנית במיוחד עבורך - בהתאם למטרות, יכולות ולוח הזמנים שלך.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">ליווי וזמינות</h4>
                        <p className="text-gray-600">אני כאן בשבילך - לענות על שאלות, לתת מוטיבציה ולוודא שאתה בדרך הנכונה.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">גישה הוליסטית</h4>
                        <p className="text-gray-600">לא רק אימונים - גם תזונה נכונה, הרגלים בריאים ומנטליות מנצחת.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">תוצאות לטווח ארוך</h4>
                        <p className="text-gray-600">המטרה שלי היא לא רק להגיע ליעד, אלא לוודא שתוכל לשמור עליו לכל החיים.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Cards Container */}
              <div className="flex justify-center order-2 lg:order-2 relative">
                {/* Mobile Header */}
                {!showDynamicText && (
                  <div className="absolute -top-20 left-1/2 transform -translate-x-1/2 z-30 lg:hidden">
                    <div className="text-center">
                      <h3 className="text-4xl font-bold text-gray-800 leading-tight">
                        למה אני יכול לעזור לך
                        <br />
                        <span className="relative inline-block">
                          <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
                            להצליח?
                          </span>
                          <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-red-600"></div>
                        </span>
                      </h3>
                    </div>
                  </div>
                )}

                <div
                  ref={cardsContainerRef}
                  className="relative flex-shrink-0"
                  style={{ height: cardHeight, width: "320px" }}
                >
                  {cards.slice(0, 5).map((card, index) => {
                    const cardTransform = getCardTransform(index);
                    const backgroundImage =
                      card.backgroundImage ||
                      defaultBackgrounds[index % defaultBackgrounds.length];
                    
                    // השתמש בטקסט הספציפי של הכרטיס במקום הכללי
                    const mobileText = card.mobileText || mobileTexts[index] || mobileTexts[0];

                    return (
                      <div
                        key={index}
                        className="absolute overflow-hidden shadow-2xl"
                        style={{
                          ...cardStyle,
                          top: 0,
                          left: "50%",
                          transform: `translateX(-50%) ${cardTransform.transform}`,
                          opacity: cardTransform.opacity,
                          zIndex: cardTransform.zIndex,
                          pointerEvents: cardTransform.pointerEvents,
                        }}
                      >
                        <div
                          className="absolute inset-0 z-0"
                          style={{
                            backgroundImage: `url('${backgroundImage}')`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        />

                        {card.badge && (
                          <div className="absolute top-4 right-4 z-20">
                            <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-full bg-red-500/90 backdrop-blur-sm text-white text-xs font-semibold">
                              {card.badge}
                            </div>
                          </div>
                        )}

                        <div className="relative z-10 p-6 h-full flex flex-col justify-end">
                          {/* Mobile Dynamic Text */}
                          {showDynamicText && (
                            <div className="relative lg:hidden text-center">
                              <h4 className="text-lg font-bold text-white mb-1 drop-shadow-lg">
                                {mobileText.title}
                              </h4>
                              <p className="text-sm text-white/90 drop-shadow-md">
                                {mobileText.subtitle}
                              </p>
                            </div>
                          )}

                          {/* Desktop Card Content */}
                          <div className="relative hidden lg:block">
                            {card.content ? (
                              card.content
                            ) : (
                              <div className="text-center">
                                <h3 className="text-xl font-bold text-white leading-tight mb-2 drop-shadow-lg">
                                  {card.title}
                                </h3>
                                {card.subtitle && (
                                  <p className="text-sm text-white/90 leading-relaxed drop-shadow-md">
                                    {card.subtitle}
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollStack;