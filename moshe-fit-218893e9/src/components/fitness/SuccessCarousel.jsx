import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { TrendingUp } from 'lucide-react';
import StackedCarousel from '@/components/fitness/StackedCarousel';

const successStories = [
{
  id: 1,
  name: "מיכאל",
  achievement: "ירידה במשקל וחיטוב",
  beforeImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/eb25c2fa0_1.png',
  afterImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/1ece69be5_2.png',
  description: "השינוי של מיכאל הוא דוגמה לעקביות וכוח רצון.",
  tags: ["ירידה במשקל", "חיטוב", "תזונה נכונה"],
  trainingDuration: "3 חודשים"
},
{
  id: 2,
  name: "דניאל",
  achievement: "עלייה במסת שריר",
  beforeImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/9166d1d23_3.png',
  afterImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/141f5f561_4.png',
  description: "בעזרת תכנית מותאמת, דניאל בנה מסת שריר מרשימה.",
  tags: ["מסת שריר", "תכנית אימונים", "תזונה"],
  trainingDuration: "5 חודשים"
},
{
  id: 3,
  name: "שרה",
  achievement: "עיצוב וחיטוב הגוף",
  beforeImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/061a224f0_5.png',
  afterImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/73e95e6cb_6.png',
  description: "שרה התמידה בתכנית והשיגה תוצאות מדהימות.",
  tags: ["חיטוב", "כוח", "אימונים אישיים"],
  trainingDuration: "6 חודשים"
},
{
  id: 4,
  name: "רוני",
  achievement: "ירידה של 10 ק\"ג",
  beforeImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/424b82285_7.png',
  afterImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/2936e7b5a_8.png',
  description: "רוני עשתה שינוי מדהים באורח החיים שלה.",
  tags: ["ירידה במשקל", "שינוי הרגלים", "בריאות"],
  trainingDuration: "4 חודשים"
},
{
  id: 5,
  name: "יונתן",
  achievement: "חיטוב הגוף והגדלת כוח",
  beforeImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/d38936c0c_9.png',
  afterImage: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/8ec65f275_10.png',
  description: "יונתן עבד קשה כדי לעצב את גופו ולחזק את מסת השריר.",
  tags: ["חיטוב", "כוח", "בניית שריר"],
  trainingDuration: "7 חודשים"
}];


export default function SuccessCarousel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showPromptText, setShowPromptText] = useState(false);

  useEffect(() => {
    if (isInView && !showPromptText) {
      const timer = setTimeout(() => {
        setShowPromptText(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isInView, showPromptText]);

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-[#FAF9F6]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) =>
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-red-400/20 rounded-full"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 0),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 0)
          }}
          animate={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 0),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 0)
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear"
          }} />
        )}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 pb-[52px] relative">

          <Badge className="bg-red-100 text-red-800 border-red-200 px-4 py-2 mb-6">
            <TrendingUp className="w-4 h-4 ml-2" />
            התוצאות מדברות בעצמן
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
            קודם כל{' '}
            <motion.span
              initial={{ color: '#1F2937' }}
              animate={isInView ? { color: '#EF4444' } : {}}
              transition={{ duration: 0.7, delay: 0.8 }}>
              תוצאות
            </motion.span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-6">
            הצטרפו למאות לקוחות שכבר עברו את השינוי והגיעו למטרות שלהם.
          </p>
          
          <AnimatePresence>
            {showPromptText &&
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute bottom-0 inset-x-0 flex justify-center">
                <div className="inline-flex items-center gap-2 bg-red-50 text-red-800 px-4 py-2 rounded-full border border-red-200 shadow-sm whitespace-nowrap">
                  <dotlottie-wc
                  src="https://lottie.host/7bf2902d-b691-41f7-9b96-9f68e75f6f3a/oiHd6n7zXJ.lottie"
                  style={{ width: '20px', height: '20px' }}
                  speed="1"
                  autoplay
                  loop>
                  </dotlottie-wc>
                  <span className="hidden md:inline text-sm font-semibold">הזז את הסליידר כדי לראות את השינוי </span>
                  <span className="md:hidden text-sm font-semibold">הזז את הסליידר כדי לראות את השינוי</span>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-5xl mx-auto relative">

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-4 sm:p-6 md:p-8">
              <StackedCarousel items={successStories} isInView={isInView} autoRotate={false} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}