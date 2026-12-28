import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Star,
  Bookmark,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { CATEGORIES, formatRupiah } from '../data/mockKos';
import { SmartImage } from './SmartImage';
import { StatusBadge } from './Badge';
import starPattern from '../star-pattern.jpg';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ExploreView({
  units,
  favorites,
  onSelectUnit,
  onToggleSave,
}) {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedCity, setSelectedCity] = useState('Semua Kota');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const cities = useMemo(() => {
    const unique = Array.from(new Set(units.map((u) => u.city).filter(Boolean)));
    return ['Semua Kota', ...unique];
  }, [units]);

  const filteredUnits = useMemo(() => {
    const list = units.filter((u) => {
      const matchesCat =
        selectedCategory === 'Semua' || u.category === selectedCategory;
      const matchesCity =
        selectedCity === 'Semua Kota' || u.city === selectedCity;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.location.toLowerCase().includes(q) ||
        u.category.toLowerCase().includes(q);
      const matchesPrice =
        maxPrice === 'all' ||
        (maxPrice === '2jt' && u.pricePerMonth <= 2000000) ||
        (maxPrice === '3jt' && u.pricePerMonth <= 3000000);
      return matchesCat && matchesCity && matchesSearch && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerMonth - b.pricePerMonth);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerMonth - a.pricePerMonth);
    }
    if (sortBy === 'rating-desc') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [units, selectedCategory, selectedCity, searchQuery, maxPrice, sortBy]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-24 md:pb-16"
    >
      {/* Gumroad Discover Filter Band with Nano Banana Black & Green Star Pattern */}
      <section className="relative overflow-hidden border-b border-black bg-[#0D1A12]">
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none select-none flex flex-col"
        >
          {[0, 1].map((row) => (
            <div key={row} className="flex shrink-0">
              {[0, 1, 2, 3, 4, 5, 6].map((col) => (
                <img
                  key={col}
                  src={starPattern}
                  alt=""
                  className="w-[320px] h-[320px] object-cover shrink-0 block"
                />
              ))}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-[#111111]/60 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-medium text-3xl sm:text-4xl tracking-tight text-white">
                Jelajah Hunian
              </h1>
              <p className="text-neutral-200 text-sm mt-1">
                Kamar kos, studio, dan kontrakan terverifikasi.
              </p>
            </div>
            <span className="px-3 py-1 rounded bg-[#22E556] border border-black text-xs text-black font-bold">
              {filteredUnits.length} hunian tersedia
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded bg-white border border-black">
              <Search className="w-4 h-4 text-black shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari lokasi, kampus, atau nama kos..."
                className="w-full bg-transparent text-sm text-black placeholder:text-neutral-500 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-neutral-500 hover:text-black"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded bg-white border border-black">
                <MapPin className="w-4 h-4 text-black shrink-0" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-transparent text-sm text-black font-semibold focus:outline-none cursor-pointer"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded bg-gradient-to-r from-[#22E556] to-[#4ADE80] border border-black">
                <SlidersHorizontal className="w-4 h-4 text-black shrink-0" />
                <select
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="bg-transparent text-sm text-black font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="all">Semua Harga</option>
                  <option value="2jt">Maks. Rp 2 Juta/bln</option>
                  <option value="3jt">Maks. Rp 3 Juta/bln</option>
                </select>
              </div>

              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded bg-white border border-black">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm text-black font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="default">Urutkan: Rekomendasi</option>
                  <option value="price-asc">Harga Termurah</option>
                  <option value="price-desc">Harga Tertinggi</option>
                  <option value="rating-desc">Rating Tertinggi</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded text-xs font-semibold whitespace-nowrap border transition-colors ${active
                    ? 'bg-[#22E556] text-black border-black'
                    : 'bg-white border-black text-black hover:bg-[#F4F4F0]'
                    }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gumroad-style Product Cards */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8">
        {filteredUnits.length === 0 ? (
          <div className="rounded border border-black bg-white p-12 text-center">
            <p className="font-semibold text-lg text-black">
              Hunian tidak ditemukan
            </p>
            <p className="text-sm text-neutral-500 mt-1">
              Coba ubah kata kunci pencarian atau reset filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Semua');
                setSelectedCity('Semua Kota');
                setSearchQuery('');
                setMaxPrice('all');
                setSortBy('default');
              }}
              className="mt-5 px-5 py-2 rounded bg-[#22E556] border border-black text-black text-xs font-semibold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <motion.div
            key={selectedCategory + searchQuery + maxPrice}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredUnits.map((unit) => {
              const isSaved = favorites.includes(unit.id);
              return (
                <motion.article
                  key={unit.id}
                  variants={cardVariants}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => onSelectUnit(unit)}
                  className="group cursor-pointer rounded bg-white border border-black overflow-hidden flex flex-col justify-between hover:bg-[#FAFAF8] transition-colors"
                >
                  <div>
                    <div className="relative h-52 overflow-hidden bg-neutral-100 border-b border-black">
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
                        aria-label="Simpan hunian"
                        className={`absolute top-3 right-3 w-8 h-8 rounded border border-black flex items-center justify-center transition-colors ${isSaved
                          ? 'bg-[#22E556] text-black'
                          : 'bg-white text-black hover:bg-[#22E556]'
                          }`}
                      >
                        <Bookmark
                          className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`}
                        />
                      </button>
                    </div>

                    <div className="p-4 space-y-2">
                      <h2 className="font-semibold text-base text-black leading-snug group-hover:underline underline-offset-2">
                        {unit.name}
                      </h2>

                      <p className="flex items-center gap-1.5 text-xs text-neutral-600">
                        <MapPin className="w-3.5 h-3.5 text-black shrink-0" />
                        <span className="truncate">{unit.location}</span>
                      </p>

                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-neutral-500 underline underline-offset-2">
                          {unit.ownerName}
                        </span>
                        <span className="inline-flex items-center gap-1 font-medium text-black">
                          <Star className="w-3.5 h-3.5 fill-[#22E556] text-black" />
                          {unit.rating} ({unit.reviewCount})
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Gumroad-style Bottom Price Tag */}
                  <div className="px-4 py-3 border-t border-black flex items-center justify-between bg-white">
                    <span className="inline-block px-2.5 py-1 rounded bg-gradient-to-r from-[#22E556] to-[#4ADE80] border border-black font-semibold text-xs text-black">
                      {formatRupiah(unit.pricePerMonth)}/bln
                    </span>
                    <span className="text-[11px] font-medium text-neutral-500">
                      {unit.category} • {unit.size}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
