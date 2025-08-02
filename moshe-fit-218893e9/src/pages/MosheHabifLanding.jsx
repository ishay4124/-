import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Target, TrendingUp, Star, Send } from 'lucide-react';

import Hero from '@/components/fitness/Hero';
import ProcessSection from '@/components/fitness/ProcessSection';
import TransformationStory from '@/components/fitness/TransformationStory';
import SuccessCarousel from '@/components/fitness/SuccessCarousel';
import ContactForm from '@/components/fitness/ContactForm';
import DynamicNavigation from '@/components/ui/DynamicNavigation';
import LoadingScreen from '@/components/ui/LoadingScreen';

export default function MosheHabifLanding() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      return !sessionStorage.getItem('loadingScreenShown');
    }
    return true;
  });

  const navLinks = [
    { id: 'hero', label: 'התחלה', href: '#hero', icon: <Dumbbell className="w-4 h-4" /> },
    { id: 'success-carousel', label: 'סיפורי הצלחה', href: '#success-carousel', icon: <Star className="w-4 h-4" /> },
    { id: 'process-section', label: 'התהליך', href: '#process-section', icon: <Target className="w-4 h-4" /> },
    { id: 'transformation', label: 'השינוי שלי', href: '#transformation', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'contact-form', label: 'צור קשר', icon: <Send className="w-4 h-4" /> },
  ];

  useEffect(() => {
    const scriptId = 'dotlottie-player-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://unpkg.com/@lottiefiles/dotlottie-wc@0.6.2/dist/dotlottie-wc.js';
      script.type = 'module';
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.2,
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    navLinks.forEach(link => {
      const element = document.getElementById(link.id);
      if (element) observer.observe(element);
    });

    return () => {
      navLinks.forEach(link => {
        const element = document.getElementById(link.id);
        if (element) observer.unobserve(element);
      });
    };
  }, [isLoading, navLinks]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('loadingScreenShown', 'true');
    }
  };

  const whatsappLink = "https://wa.me/972557709963?text=היי%20משה%2C%20הגעתי%20מהאתר%20שלך%20ואני%20מעוניין%2Fת%20בפרטים%20נוספים.";

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          className="min-h-screen text-gray-800"
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          <style>{`
            html { scroll-behavior: smooth; direction: rtl; }
            body { direction: rtl; }
            dotlottie-wc { display: block; }
          `}</style>
          
          <div className="fixed inset-0 z-0">
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/023faf8c7_IMG_4165.jpg')` }}
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <Hero />
            </div>
          </div>

          <div className="fixed inset-0 bg-gradient-to-br from-[#FAF9F6]/30 via-[#FAF9F6] to-[#FAF9F6] -z-10" />

          <div className="fixed top-6 right-6 z-50 hidden md:block">
            <DynamicNavigation 
              links={navLinks} 
              activeLink={activeSection} 
              showLabelsOnMobile={true}
              backgroundColor="rgba(255, 255, 255, 0.6)"
              textColor="#4B5563"
              highlightColor="#FEE2E2"
            />
          </div>

          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="fixed bottom-6 right-6 z-50 rounded-full overflow-hidden transition-transform hover:scale-110 active:scale-95"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-1">
              <dotlottie-wc 
                src="https://lottie.host/a63dc773-216e-43ff-afd9-bacba9a544c1/puxGe9U2E0.lottie" 
                style={{ width: '100%', height: '100%' }} 
                speed="1" 
                autoplay 
              ></dotlottie-wc>
            </div>
          </a>

          <div id="hero" className="h-screen"></div>

          <section id="success-carousel" className="relative min-h-screen bg-[#FAF9F6] z-20">
            <div className="pt-20">
              <SuccessCarousel />
            </div>
          </section>

          <div id="process-section" className="relative z-20">
            <ProcessSection />
          </div>

          <div id="transformation" className="relative z-20">
            <TransformationStory />
          </div>

          <div id="contact-form" className="relative z-20">
            <ContactForm />
          </div>

          <footer className="bg-[#FAF9F6] border-t border-stone-200 py-12 relative z-20">
            <div className="container mx-auto px-6">
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                    <Dumbbell className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-lg font-bold text-gray-800">משה פיטנס</span>
                </div>
                <p className="text-gray-600 mb-6">מאמן כושר מוסמך עם ניסיון של 10+ שנים</p>
                <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-gray-500">
                  <a 
                    href="https://wa.me/972557709963?text=היי%20משה%2C%20הגעתי%20מהאתר%20שלך%20ואני%20מעוניין%2Fת%20בפרטים%20נוספים." 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group"
                  >
                    ווסטאפ: משה חביף
                    <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                  <a 
                    href="mailto:jabif80@gmail.com?subject=פנייה מהאתר&body=היי משה, הגעתי מהאתר שלך ואני מעוניין/ת בפרטים נוספים."
                    className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group"
                  >
                    אימייל: jabif80@gmail.com
                    <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                  <a 
                    href="https://www.instagram.com/moises_jabif?igsh=MTRpOXoyeWpwaTBy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group"
                  >
                    אינסטגרם: @moises_jabif
                    <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </div>
              </div>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  );
}