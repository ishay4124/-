import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Target, Calendar, TrendingUp, CheckCircle } from 'lucide-react';
import TimelineItem from '@/components/fitness/TimelineItem';

const processSteps = [
    {
      icon: Target,
      title: "הערכה ראשונית ומטרות",
      description: "בשיחת היכרות *אישית*, נבין לעומק את המטרות שלך, הרקע, סגנון החיים והעדפות. זהו הבסיס לבניית תכנית שתעבוד *בשבילך*.",
    },
    {
      icon: Calendar,
      title: "בניית תכנית מותאמת אישית",
      description: "אני בונה עבורך תכנית אימונים ותזונה *מדויקת ומפורטת*, המותאמת במיוחד *למטרות שהגדרנו*, לרמה שלך וללוח הזמנים שלך.",
    },
    {
      icon: TrendingUp,
      title: "ליווי, מעקב והתאמות",
      description: "אנחנו מתחילים ליישם את התכנית. אני *מלווה אותך*, עונה על שאלות, מספק *מוטיבציה*, ועושה התאמות בתכנית לפי ההתקדמות שלך כדי *למקסם תוצאות*.",
    },
    {
      icon: CheckCircle,
      title: "השגת תוצאות ושימור",
      description: "לאחר שהגענו למטרה, אני מצייד אותך ב*ידע וכלים* לשמור על התוצאות *לטווח הארוך*, כדי שהשינוי שעשית יהפוך לחלק בלתי נפרד מאורח החיים שלך.",
    }
];

export default function ProcessSection() {
    const scrollRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const progressLineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
    const movingDotTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

    const parallaxIntensity = 80;
    
    return (
        <section ref={scrollRef} id="process-section" className="py-20 relative overflow-hidden bg-[#FAF9F6]">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                      איך נגיע יחד
                      <br />
                      <span className="bg-gradient-to-r from-red-500 to-rose-500 bg-clip-text text-transparent">
                        למטרות שלך
                      </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                      תהליך מוכח שמבוסס על מדע, ניסיון, והתאמה אישית מלאה.
                    </p>
                </div>

                <div className="relative mt-12 max-w-7xl mx-auto">
                    <div className="absolute right-[-4px] md:right-1/2 top-0 w-2 h-full bg-gray-200 rounded -translate-x-1/2" />
                    
                    <motion.div 
                        className="absolute right-[-4px] md:right-1/2 top-0 w-2 bg-gradient-to-b from-red-400 to-rose-500 rounded -translate-x-1/2"
                        style={{ 
                            height: progressLineHeight, 
                            originY: 0
                        }}
                    />
                    
                    <motion.div
                        className="absolute right-[-27px] md:right-[calc(50%-23px)] -translate-x-1/2 z-10"
                        style={{ top: movingDotTop }}
                    >
                        <div className="w-8 h-8 rounded-full bg-white border-3 border-red-500 flex items-center justify-center shadow-lg">
                            <motion.div 
                                className="w-4 h-4 bg-red-500 rounded-full"
                                animate={{ scale: [1, 1.3, 1] }}
                                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                            />
                        </div>
                    </motion.div>
                    
                    <div className="space-y-24 relative z-0">
                        {processSteps.map((step, index) => (
                           <TimelineItem key={index} step={step} index={index} smoothProgress={smoothProgress} parallaxIntensity={parallaxIntensity} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}