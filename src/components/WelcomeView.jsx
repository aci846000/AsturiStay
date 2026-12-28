import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search, KeyRound } from 'lucide-react';
import { RoomIllustration } from './RoomIllustration';

export function WelcomeView({ onEnterExplore, onOpenSearch, onOpenResident, onOpenOwner }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen flex flex-col bg-cream text-charcoal"
    >
      {/* Top Warm Cream Area */}
      <div className="flex-1 flex flex-col justify-between px-6 pt-6 pb-12 max-w-2xl w-full mx-auto">
        {/* Minimal Header */}
        <header className="flex items-center justify-between">
          <button
            onClick={onOpenSearch}
            aria-label="Cari hunian"
            className="w-10 h-10 rounded-full border border-charcoal/15 flex items-center justify-center text-charcoal hover:bg-charcoal hover:text-cream transition-colors"
          >
            <Search className="w-4 h-4" strokeWidth={2.2} />
          </button>

          <span className="font-display font-extrabold text-xs tracking-[0.22em] uppercase text-charcoal/60">
            ASTURISTAY
          </span>

          <button
            onClick={onOpenOwner}
            className="px-3 py-1 rounded-full border border-charcoal/20 text-[11px] font-semibold text-charcoal/70 hover:border-charcoal hover:text-charcoal transition-colors"
          >
            Pemilik
          </button>
        </header>

        {/* Hero Visual */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="my-auto py-8 flex flex-col items-center"
        >
          <div className="w-full max-w-[340px]">
            <RoomIllustration type="hero" className="w-full h-auto" />
          </div>

          <div className="mt-4 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-mint text-charcoal text-[11px] font-bold uppercase tracking-wider">
              Terverifikasi
            </span>
            <span className="px-3 py-1 rounded-full bg-mustard text-charcoal text-[11px] font-bold uppercase tracking-wider">
              Tanpa Ribet
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Curved Charcoal Black Block */}
      <motion.section
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bg-charcoal text-cream rounded-t-[36px] px-6 pt-10 pb-10"
      >
        <div className="max-w-2xl mx-auto flex flex-col items-start gap-6">
          <div className="space-y-3">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl leading-[1.08] tracking-tight uppercase">
              SELAMAT DATANG DI ASTURISTAY
            </h1>
            <p className="text-cream/75 text-sm sm:text-base leading-relaxed max-w-md">
              Temukan kos dan kontrakan pilihan berkarakter tenang, bersih, dan transparan di seluruh kota favoritmu.
            </p>
          </div>

          <div className="w-full flex items-center justify-between pt-2">
            <button
              onClick={onOpenResident}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-cream transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5 text-mustard" />
              <span>Sudah menyewa? Portal Penghuni</span>
            </button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              onClick={onEnterExplore}
              aria-label="Masuk ke daftar hunian"
              className="w-16 h-16 rounded-full bg-cream text-charcoal flex items-center justify-center hover:bg-mustard transition-colors shrink-0"
            >
              <ArrowRight className="w-6 h-6" strokeWidth={2.5} />
            </motion.button>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}
