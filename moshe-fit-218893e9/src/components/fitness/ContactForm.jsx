
import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Send, MessageCircle, Mail, Instagram, Clock, CheckCircle } from 'lucide-react';
import { SendEmail } from '@/api/integrations';

export default function ContactForm() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    goal: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [phoneError, setPhoneError] = useState('');
  const [nameError, setNameError] = useState('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const validatePhone = (phone) => {
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanPhone.startsWith('05')) {
      return 'מספר טלפון חייב להתחיל ב-05';
    }
    if (cleanPhone.length !== 10) {
      return 'מספר טלפון חייב להכיל בדיוק 10 ספרות';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNameError('');
    setPhoneError('');
    setSubmitError(null);
    let hasErrors = false;

    if (!formData.name.trim()) {
      setNameError('חייב למלא שדה זה');
      hasErrors = true;
    }

    if (!formData.phone.trim()) {
      setPhoneError('חייב למלא שדה זה');
      hasErrors = true;
    } else {
      const phoneValidationError = validatePhone(formData.phone);
      if (phoneValidationError) {
        setPhoneError(phoneValidationError);
        hasErrors = true;
      }
    }

    if (hasErrors) {
      return;
    }

    setIsSubmitting(true);

    try {
      const emailContent = `
פרטי הרשמה חדשים מאתר דף נחיתה משה חביף

שם מלא: ${formData.name}
טלפון: ${formData.phone}
${formData.goal ? `מה המטרה שלך: ${formData.goal}` : 'המטרה לא צוינה'}
הודעה נוספת: ${formData.message || 'לא הוספה הודעה נוספת'}

---
הודעה נשלחה מאתר דף נחיתה משה חביף
תאריך: ${new Date().toLocaleDateString('he-IL')}
שעה: ${new Date().toLocaleTimeString('he-IL')}
      `;

      await SendEmail({
        to: 'jabif80@gmail.com', // Corrected email recipient
        subject: `פרטי הרשמה חדשים מ-${formData.name}`,
        body: emailContent,
        from_name: 'דף נחיתה משה חביף'
      });

      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', goal: '', message: '' });
      }, 3000);
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitError('אירעה שגיאה בשליחת ההודעה. אנא נסה שוב מאוחר יותר או צור קשר בדרך אחרת.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'name') setNameError('');
    if (name === 'phone') setPhoneError('');

    if (name === 'phone') {
      const cleanValue = e.target.value.replace(/\D/g, '').slice(0, 10);
      let formattedValue = cleanValue;
      if (cleanValue.length > 6) {
        formattedValue = `${cleanValue.slice(0, 3)}-${cleanValue.slice(3, 6)}-${cleanValue.slice(6)}`;
      } else if (cleanValue.length > 3) {
        formattedValue = `${cleanValue.slice(0, 3)}-${cleanValue.slice(3)}`;
      }
      setFormData({ ...formData, [name]: formattedValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  if (isSubmitted) {
    return (
      <section id="contact-form" className="py-20 relative overflow-hidden bg-[#FAF9F6]">
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-green-100 border border-green-200 rounded-2xl p-12">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-green-800 mb-4">תודה רבה!</h3>
              <p className="text-xl text-green-700 mb-6">
                הודעתך נשלחה בהצלחה. אחזור אליך בהקדם האפשרי.
              </p>
              <p className="text-green-600 font-semibold">
                בדרך כלל אני מגיב תוך 24 שעות
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section ref={ref} id="contact-form" className="py-20 relative overflow-hidden bg-[#FAF9F6]">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
              מוכן לשנות<br />
              <span className="bg-gradient-to-r from-red-500 to-rose-500 bg-clip-text text-transparent">את החיים שלך?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              השלב הראשון הוא <span className="text-red-600 font-semibold">יצירת קשר</span>.
              בואו נדבר על המטרות שלך ונראה איך אני יכול לעזור לך להגיע אליהן.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div variants={itemVariants}>
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">מלא את הפרטים ואחזור אליך</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name" className="text-gray-700 mb-2 block">שם מלא</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} required className={`bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-red-500 ${nameError ? 'border-red-500' : ''}`} placeholder="השם שלך" />
                        {nameError && <p className="text-red-500 text-sm mt-1">{nameError}</p>}
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-gray-700 mb-2 block">טלפון</Label>
                        <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required className={`bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-red-500 ${phoneError ? 'border-red-500' : ''}`} placeholder="050-123-4567" />
                        {phoneError && <p className="text-red-500 text-sm mt-1">{phoneError}</p>}
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="goal" className="text-gray-700 mb-2 block">מה המטרה שלך? (אופציונלי)</Label>
                      <Input id="goal" name="goal" value={formData.goal} onChange={handleChange} className="bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-red-500" placeholder="ירידה במשקל, עלייה במסה, חזרה לכושר..." />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-gray-700 mb-2 block">הודעה נוספת (אופציונלי)</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} className="bg-gray-100 border-gray-300 text-gray-800 placeholder-gray-400 focus:border-red-500" placeholder="ספר לי עוד על המטרות שלך, החוויה הקודמת שלך עם ספורט, או כל דבר אחר שחשוב לי לדעת..." />
                    </div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 text-white font-bold py-4 text-lg shadow-lg shadow-red-500/30">
                        {isSubmitting ? (
                          <div className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />שולח...</div>
                        ) : (
                          <><Send className="w-5 h-5 ml-2" />שלח הודעה</>
                        )}
                      </Button>
                    </motion.div>
                    {submitError && (
                      <p className="text-red-600 text-center mt-4 font-semibold bg-red-100 border border-red-200 p-3 rounded-lg">{submitError}</p>
                    )}
                  </form>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-8">
              <Card className="bg-white border-gray-200 shadow-lg">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">דרכי יצירת קשר</h3>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center"><MessageCircle className="w-6 h-6 text-white" /></div>
                      <div>
                        <h4 className="font-semibold text-gray-800">ווסטאפ</h4>
                        <p className="text-gray-600"><a href="https://wa.me/972557709963?text=היי%20משה%2C%20הגעתי%20מהאתר%20שלך%20ואני%20מעוניין%2Fת%20בפרטים%20נוספים." target="_blank" rel="noopener noreferrer" className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group">משה חביף<span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span></a></p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center"><Mail className="w-6 h-6 text-white" /></div>
                      <div>
                        <h4 className="font-semibold text-gray-800">אימייל</h4>
                        <a href="mailto:jabif80@gmail.com?subject=פנייה מהאתר&body=היי משה, הגעתי מהאתר שלך ואני מעוניין/ת בפרטים נוספים." className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group">jabif80@gmail.com<span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span></a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center"><Instagram className="w-6 h-6 text-white" /></div>
                      <div>
                        <h4 className="font-semibold text-gray-800">אינסטגרם</h4>
                        <a href="https://www.instagram.com/moises_jabif?igsh=MTRpOXoyeWpwaTBy" target="_blank" rel="noopener noreferrer" className="relative inline-block text-red-500 hover:text-red-600 transition-colors duration-200 group">@moises_jabif<span className="absolute bottom-0 right-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full"></span></a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-rose-500 rounded-full flex items-center justify-center"><Clock className="w-6 h-6 text-white" /></div>
                      <div>
                        <h4 className="font-semibold text-gray-800">זמינות</h4>
                        <p className="text-gray-600">א׳-ו׳ 6:00-22:00, ש׳ 8:00-14:00</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-red-50 border border-red-200">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">מה קורה אחרי יצירת הקשר?</h3>
                  <div className="space-y-3 text-gray-600">
                    <p><span className="text-red-500 font-bold">✓</span> אחזור אליך תוך 24 שעות</p>
                    <p><span className="text-red-500 font-bold">✓</span> נקבע שיחת היכרות חינמית</p>
                    <p><span className="text-red-500 font-bold">✓</span> נבנה יחד את התכנית המתאימה לך</p>
                    <p><span className="text-red-500 font-bold">✓</span> נתחיל את המסע למטרות שלך</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
