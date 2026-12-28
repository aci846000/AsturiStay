import React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, MapPin, Star } from 'lucide-react';
import { formatRupiah } from '../data/mockKos';
import { SmartImage } from './SmartImage';
import { StatusBadge } from './Badge';

export function FavoritesView({
  units,
  favorites,
  onToggleSave,
  onSelectUnit,
  onExplore,
}) {
  const savedUnits = units.filter((u) => favorites.includes(u.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-28 md:pb-16"
    >
      <div className="mb-8 pb-4 border-b border-[#111111]">
        <h1 className="font-bold text-2xl sm:text-3xl text-[#111111]">
          Hunian Tersimpan
        </h1>
        <p className="text-sm text-neutral-600 mt-1">
          Daftar kos dan kontrakan pilihan yang Anda simpan untuk dibandingkan.
        </p>
      </div>

      {savedUnits.length === 0 ? (
        <div className="rounded-xl bg-white border border-[#111111] p-12 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#F4F4F0] border border-[#111111] flex items-center justify-center mx-auto mb-4 text-[#111111]">
            <Bookmark className="w-5 h-5" />
          </div>
          <h2 className="font-bold text-lg text-[#111111]">
            Belum ada hunian tersimpan
          </h2>
          <p className="text-sm text-neutral-500 mt-1 max-w-sm mx-auto">
            Klik ikon bookmark pada kartu hunian untuk menyimpannya di sini.
          </p>
          <button
            onClick={onExplore}
            className="mt-6 px-5 py-2.5 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold"
          >
            Jelajah Hunian
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedUnits.map((unit) => (
            <motion.div
              key={unit.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onSelectUnit(unit)}
              className="cursor-pointer rounded-xl bg-white border border-[#111111] overflow-hidden flex flex-col justify-between group hover:bg-[#FAFAF8] transition-colors"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-neutral-100 border-b border-[#111111]">
                  <SmartImage
                    src={unit.images[0]}
                    alt={unit.name}
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <StatusBadge label={unit.status} tone={unit.statusTone} />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(unit.id);
                    }}
                    aria-label="Hapus dari favorit"
                    className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] flex items-center justify-center"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-neutral-500">
                    <span>{unit.category} • {unit.size}</span>
                    <span className="inline-flex items-center gap-1 text-[#111111]">
                      <Star className="w-3.5 h-3.5 fill-[#22E556] text-[#111111]" />
                      {unit.rating}
                    </span>
                  </div>
                  <h2 className="font-bold text-base text-[#111111] group-hover:underline underline-offset-2">
                    {unit.name}
                  </h2>
                  <p className="flex items-center gap-1.5 text-xs text-neutral-600">
                    <MapPin className="w-3.5 h-3.5 text-[#111111] shrink-0" />
                    <span className="truncate">{unit.location}</span>
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#111111] flex items-center justify-between bg-white">
                <span className="inline-block px-2.5 py-1 rounded-md bg-[#22E556] border border-[#111111] font-bold text-xs text-[#111111]">
                  {formatRupiah(unit.pricePerMonth)}/bln
                </span>
                <span className="text-xs font-semibold text-neutral-500">
                  {unit.ownerName}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
