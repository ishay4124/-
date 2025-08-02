
import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import ScrollStack from '@/components/ui/ScrollStack';
import { useIsMobile } from '@/components/hooks/useIsMobile';
import CinematicScalingSection from '@/components/fitness/CinematicScalingSection';

const galleryCards = [
  {
    backgroundImage: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/195e6bb3c_IMG_4166.jpg",
    title: "כוח מוחלט",
    subtitle: "תוצאה של שנים של עבודה קשה",
    badge: "רצון",
    textContent: {
      title: {
          before: "ניסיון ",
          highlighted: "מוכח",
          after: " של 10+ שנים"
      },
      description: "אלפי שעות של אימונים, מאות לקוחות מרוצים, ותוצאות שמדברות בעד עצמן. כל תכנית שאני בונה מבוססת על שנים של ניסיון מעשי ולמידה מתמדת מהתחום.",
      highlights: ["500+ לקוחות מרוכבים", "תוצאות מוכחות", "שיטות מתקדמות"]
    },
    mobileText: {
      title: "ניסיון מוכח של 10+ שנים",
      subtitle: "מאות לקוחות מרוצים ותוצאות שמדברות בעד עצמן"
    }
  },
  {
    backgroundImage: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/5a1c7944e_.jpg",
    title: "יציבות פנימית",
    subtitle: "בניית בסיס חזק ויציב",
    badge: "חוזק",
    textContent: {
      title: {
        before: "התאמה ",
        highlighted: "אישית",
        after: " מלאה"
      },
      description: "כל תכנית נבנית במיוחד עבורך - בהתאם למטרות, יכולות ולוח הזמנים שלך. אין פתרונות גנריים, רק תכנית מותאמת אישית שתעבוד בדיוק בשבילך.",
      highlights: ["תכנית מותאמת אישית", "גמישות מלאה", "התאמה לסגנון החיים"]
    },
    mobileText: {
      title: "התאמה אישית מלאה",
      subtitle: "תכנית מותאמת אישית בדיוק בשבילך"
    }
  },
  {
    backgroundImage: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/0aa443d54_-.jpg",
    title: "התמדה יומית",
    subtitle: "כל אימון הוא השקעה",
    badge: "משמעת",
    textContent: {
      title: {
        before: "ליווי ",
        highlighted: "וזמינות",
        after: ""
      },
      description: "אני כאן בשבילך - לענות על שאלות, לתת מוטיבציה ולוודא שאתה בדרך הנכונה. זמין דרך ווטסאפ, אימייל וקריאות וידאו לפי הצורך.",
      highlights: ["זמינות מלאה", "תמיכה רגשית", "מעקב שוטף"]
    },
    mobileText: {
      title: "ליווי וזמינות מלאה",
      subtitle: "תמיכה ומוטיבציה בכל הדרך"
    }
  },
  {
    backgroundImage: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/9804562fe_-.jpg",
    title: "תוצאות מוכחות",
    subtitle: "השקעה שמחזירה עצמה",
    badge: "הישגים",
    textContent: {
      title: {
        before: "גישה ",
        highlighted: "מנצחת",
        after: " ותוצאות לטווח ארוך"
      },
      description: "לא רק אימונים - גם תזונה נכונה, הרגלים בריאים ומנטליות מנצחת. המטרה שלי היא לא רק להגיע ליעד, אלא לוודא שתוכל לשמור עליו לכל החיים.",
      highlights: ["שינוי הרגלים", "תזונה מותאמת", "מנטליות מנצחת"]
    },
    mobileText: {
      title: "גישה מנצחת לטווח ארוך",
      subtitle: "שינוי הרגלים ומנטליות מנצחת"
    }
  }
];

export default function TransformationStory() {
  const sectionRef = useRef(null);
  const isMobile = useIsMobile();
  const isInView = useInView(sectionRef, { margin: "0px 0px -100px 0px" });

  return (
    <section 
      ref={sectionRef} 
      id="transformation" 
      className="relative z-30 bg-[#FAF9F6]"
    >
      {isMobile ? (
        <div className="h-[200vh] relative">
            <div className="sticky top-0 h-screen flex items-center justify-center">
                <CinematicScalingSection isInView={isInView} />
            </div>
        </div>
      ) : (
        <ScrollStack 
          cards={galleryCards}
          showDynamicText={true}
        />
      )}
    </section>
  );
}
