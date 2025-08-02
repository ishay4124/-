import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const videoUrls = [
  "https://files.catbox.moe/icjalm.mp4",
  "https://files.catbox.moe/7dagyv.mp4",
  "https://files.catbox.moe/vsgcse.mp4",
  "https://files.catbox.moe/xm626j.mp4"
];

export default function LoadingScreen({ onComplete, minLoadingTime = 2500, maxLoadingTime = 5000 }) {
  useEffect(() => {
    const minTimePromise = new Promise(resolve => setTimeout(resolve, minLoadingTime));
    const isDesktop = window.innerWidth >= 1024;
    const actualMaxLoadingTime = isDesktop ? maxLoadingTime : 3000; 

    const preloadVideosPromise = Promise.all(
      videoUrls.map(src =>
        new Promise((resolve) => {
          const video = document.createElement('video');
          video.src = src;
          video.preload = isDesktop ? 'metadata' : 'auto';
          video.onloadeddata = resolve;
          video.onerror = (e) => {
            console.warn(`Could not preload video: ${src}`, e);
            resolve();
          };
        })
      )
    );

    const maxTimePromise = new Promise(resolve => 
      setTimeout(() => {
        console.log('Loading screen timeout reached - proceeding to main page');
        resolve();
      }, actualMaxLoadingTime)
    );

    Promise.all([minTimePromise, Promise.race([preloadVideosPromise, maxTimePromise])])
      .then(() => onComplete())
      .catch(error => {
        console.error("Error during preloading:", error);
        onComplete();
      });
  }, [onComplete, minLoadingTime, maxLoadingTime]);

  return (
    <motion.div
      className="fixed inset-0 bg-white flex flex-col items-center justify-center z-[100]"
      dir="rtl"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
    >
      <div className="flex items-center gap-4 translate-y-10">
        <div className="flex gap-2 items-center">
          <motion.div className="w-2.5 h-2.5 bg-red-400 rounded-full" animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: 0 }} />
          <motion.div className="w-2.5 h-2.5 bg-red-400 rounded-full" animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }} />
          <motion.div className="w-2.5 h-2.5 bg-red-400 rounded-full" animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }} transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }} />
        </div>
        <motion.div animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/bb4fe8ac1_LOGOTIPOMOISESPNGBIG70.png" alt="משה חביף לוגו" className="h-28 w-auto object-contain" />
        </motion.div>
      </div>
    </motion.div>
  );
}