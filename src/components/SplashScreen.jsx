import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import brandLogo from '../assets/asturistay-logo.jpg';

export function SplashScreen({ onComplete, hold = false }) {
  useEffect(() => {
    if (hold) return undefined;
    const timer = setTimeout(() => {
      onComplete();
    }, 1400);
    return () => clearTimeout(timer);
  }, [onComplete, hold]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
      className={`${
        hold ? 'min-h-screen w-full' : 'fixed inset-0 z-50'
      } bg-[#111111] text-white flex flex-col items-center justify-center px-6`}
    >
      <motion.div
        initial={hold ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center mb-2 overflow-hidden">
          <img
            src={brandLogo}
            alt="Logo AsturiStay"
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
          Kos & Kontrakan Modern
        </p>

        <div className="w-44 h-1.5 rounded-full bg-white/15 overflow-hidden mt-8">
          <motion.div
            initial={hold ? { x: '0%' } : { x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full bg-[#22E556] rounded-full"
          />
        </div>
      </motion.div>

      <button
        onClick={onComplete}
        className="mt-10 text-xs font-semibold text-neutral-500 hover:text-[#22E556] transition-colors"
      >
        Lewati
      </button>
    </motion.div>
  );
}
