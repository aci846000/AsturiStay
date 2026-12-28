import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Bookmark,
  Bell,
  X,
  LogOut,
  User,
  Building2,
  KeyRound,
} from 'lucide-react';

export function Navbar({
  currentView,
  favoritesCount,
  currentUser,
  onNavigate,
  onOpenAuthPage,
  onLogoutUser,
}) {
  const [notifOpen, setNotifOpen] = useState(false);

  const isOwner = currentUser?.role === 'owner';
  const isPenyewa = currentUser?.role === 'penyewa';

  const navItems = isOwner
    ? [
        { id: 'owner', label: 'Properti Saya', icon: Building2 },
        { id: 'explore', label: 'Jelajah Pasar', icon: Compass },
      ]
    : isPenyewa
    ? [
        { id: 'explore', label: 'Jelajah', icon: Compass },
        {
          id: 'favorites',
          label: 'Tersimpan',
          icon: Bookmark,
          badge: favoritesCount,
        },
        { id: 'resident', label: 'Sewa Saya', icon: KeyRound },
      ]
    : [
        { id: 'explore', label: 'Jelajah', icon: Compass },
        {
          id: 'favorites',
          label: 'Tersimpan',
          icon: Bookmark,
          badge: favoritesCount,
        },
      ];

  return (
    <header className="sticky top-0 z-40 border-b border-black bg-white">
      <div className="w-full pl-5 sm:pl-8 h-[68px] flex items-center justify-between gap-4">
        {/* Gumroad-style Wordmark */}
        <button
          onClick={() => onNavigate(isOwner ? 'owner' : 'explore')}
          className="inline-flex items-center shrink-0 group"
        >
          <span className="font-bold text-2xl tracking-tighter text-black">
            AsturiStay
          </span>
        </button>

        {/* Center Text Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const active = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'text-black underline underline-offset-8 decoration-2'
                    : 'text-black/70 hover:text-black'
                }`}
              >
                <span>{item.label}</span>
                {item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#22E556] border border-black text-black text-[10px] font-bold leading-none">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Flush Full-Height Gumroad Right Buttons */}
        <div className="flex items-center h-full">
          {/* Notification */}
          <div className="relative h-full flex items-center pr-3">
            <button
              onClick={() => setNotifOpen((v) => !v)}
              aria-label="Notifikasi"
              className="w-9 h-9 rounded-full border border-black/25 hover:border-black flex items-center justify-center text-black transition-colors relative"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#22E556] border border-black" />
            </button>

            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  className="absolute right-3 top-16 w-72 rounded-md bg-white border border-black p-4 z-50"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-xs text-black">
                      Notifikasi Terbaru
                    </span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-neutral-500 hover:text-black"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-2 text-xs">
                    {isOwner ? (
                      <>
                        <div className="p-3 rounded bg-[#22E556]/25 border border-black/20">
                          <p className="font-semibold text-black">
                            Pengajuan Sewa Baru
                          </p>
                          <p className="text-neutral-700 mt-0.5">
                            Cek tab Pengajuan Sewa untuk mengonfirmasi calon penghuni.
                          </p>
                        </div>
                        <div className="p-3 rounded bg-[#F4F4F0] border border-black/15">
                          <p className="font-semibold text-black">
                            Laporan Perawatan
                          </p>
                          <p className="text-neutral-600 mt-0.5">
                            Pantau keluhan kamar dari penghuni aktif Anda.
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="p-3 rounded bg-[#22E556]/25 border border-black/20">
                          <p className="font-semibold text-black">
                            Tagihan Januari 2027
                          </p>
                          <p className="text-neutral-700 mt-0.5">
                            Jatuh tempo 12 Jan 2027 untuk Kemang Pavilion Residence.
                          </p>
                        </div>
                        <div className="p-3 rounded bg-[#F4F4F0] border border-black/15">
                          <p className="font-semibold text-black">
                            Sisa 1 Kamar di Dago Loft
                          </p>
                          <p className="text-neutral-600 mt-0.5">
                            Unit mezzanine studio kembali tersedia.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {currentUser ? (
            <div className="h-full px-4 border-l border-black flex items-center gap-2.5 bg-white">
              <User className="w-4 h-4 text-black shrink-0" />
              <span className="hidden sm:inline text-sm font-medium text-black max-w-[110px] truncate">
                {currentUser.name}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold border border-black ${
                  isOwner
                    ? 'bg-black text-[#22E556]'
                    : 'bg-[#22E556] text-black'
                }`}
              >
                {isOwner ? 'Owner' : 'Penyewa'}
              </span>
              <button
                onClick={onLogoutUser}
                title="Keluar akun"
                className="p-1.5 rounded hover:bg-[#F4F4F0] text-black"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuthPage}
              className="h-full px-5 sm:px-7 border-l border-black bg-gradient-to-r from-[#22E556] to-[#4ADE80] hover:brightness-95 text-sm font-semibold text-black transition-all"
            >
              Masuk / Daftar
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-black bg-white flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex-1 py-3 text-[11px] font-semibold flex flex-col items-center gap-1 transition-colors relative ${
                active
                  ? 'bg-[#22E556] text-black'
                  : 'text-neutral-600 hover:text-black'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="absolute top-2 right-6 w-4 h-4 rounded-full bg-black text-white text-[9px] font-bold flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}
