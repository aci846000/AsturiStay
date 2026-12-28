import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  Bookmark,
  Star,
  MapPin,
  MessageCircle,
  CheckCircle2,
  X,
  Calendar,
  ShieldCheck,
  Send,
  ArrowRight,
} from 'lucide-react';
import { formatRupiah } from '../data/mockKos';
import { SmartImage } from './SmartImage';
import { StatusBadge } from './Badge';

export function DetailView({
  unit,
  currentUser,
  isSaved,
  onToggleSave,
  onBack,
  onSubmitBooking,
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  const [duration, setDuration] = useState('Bulanan');
  const [moveInDate, setMoveInDate] = useState('2027-01-05');
  const [applicantName, setApplicantName] = useState(currentUser?.name || '');
  const [applicantPhone, setApplicantPhone] = useState(currentUser?.phone || '');
  const [note, setNote] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'owner',
      text: `Halo! Saya ${unit.ownerName}, pengelola ${unit.name}. Ada yang ingin ditanyakan tentang unit ini?`,
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  const monthsCount = duration === 'Tahunan' ? 12 : 1;
  const rentSubtotal = unit.pricePerMonth * monthsCount;
  const discount = duration === 'Tahunan' ? Math.round(rentSubtotal * 0.05) : 0;
  const totalPayment = rentSubtotal - discount + unit.deposit;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    onSubmitBooking({
      unitId: unit.id,
      unitName: unit.name,
      applicantName: applicantName.trim() || 'Calon Penyewa',
      phone: applicantPhone.trim() || '0812-0000-0000',
      duration: duration === 'Tahunan' ? 'Tahunan (12 Bulan)' : 'Bulanan (1 Bulan)',
      moveInDate,
      totalEstimate: totalPayment,
      note: note.trim() || '-',
    });
    setBookingSuccess(true);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'owner',
          text: 'Terima kasih pesannya! Unit ini masih tersedia untuk survei besok pukul 10.00–17.00 WIB. Silakan ajukan sewa jika sudah cocok.',
        },
      ]);
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-28 md:pb-16"
    >
      <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-white border border-[#111111] text-xs font-semibold text-[#111111] hover:bg-[#22E556] transition-colors"
          >
          <ChevronLeft className="w-4 h-4" />
          <span>Kembali</span>
        </button>

        <button
          onClick={onToggleSave}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#111111] text-xs font-bold transition-colors ${
            isSaved ? 'bg-[#22E556] text-[#111111]' : 'bg-white text-[#111111] hover:bg-[#22E556]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
        </button>
      </div>

      {/* Gumroad-style Unified Product Container */}
      <div className="rounded bg-white border border-[#111111] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Photo Gallery */}
        <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#111111] p-4 sm:p-6 space-y-3 bg-[#F4F4F0]">
          <div className="relative rounded-lg overflow-hidden border border-[#111111] h-72 sm:h-[400px] bg-neutral-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={slideIdx}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="w-full h-full"
              >
                <SmartImage
                  src={unit.images[slideIdx]}
                  alt={`${unit.name} - ${unit.galleryLabels[slideIdx]}`}
                  className="w-full h-full"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-3 left-3">
              <StatusBadge label={unit.status} tone={unit.statusTone} />
            </div>
            <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-[#111111] text-white text-xs font-semibold">
              {unit.galleryLabels[slideIdx]}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {unit.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSlideIdx(idx)}
                className={`relative rounded-lg overflow-hidden h-20 sm:h-24 border transition-all ${
                  slideIdx === idx
                    ? 'border-[#111111] ring-2 ring-[#22E556]'
                    : 'border-neutral-300 opacity-70 hover:opacity-100'
                }`}
              >
                <SmartImage
                  src={img}
                  alt={unit.galleryLabels[idx]}
                  className="w-full h-full"
                />
                <span className="absolute bottom-1.5 left-2 px-1.5 py-0.5 rounded bg-[#111111] text-[10px] font-semibold text-white">
                  {unit.galleryLabels[idx]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Details & CTA */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-neutral-500">
                {unit.category} • {unit.size} • {unit.floor}
              </span>
              <div className="flex items-center gap-1 text-xs font-bold text-[#111111]">
                <Star className="w-3.5 h-3.5 fill-[#22E556] text-[#111111]" />
                <span>{unit.rating}</span>
                <span className="text-neutral-400 font-normal">({unit.reviewCount})</span>
              </div>
            </div>

            <h1 className="font-bold text-2xl sm:text-3xl text-[#111111] leading-tight">
              {unit.name}
            </h1>

            <div className="flex items-start gap-2 text-sm text-neutral-700">
              <MapPin className="w-4 h-4 text-[#111111] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#111111]">{unit.location}</p>
                <p className="text-xs text-neutral-500 mt-0.5">{unit.distanceInfo}</p>
              </div>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-neutral-200">
              {unit.description}
            </p>

            <div>
              <h2 className="text-xs font-bold text-neutral-500 mb-1.5">
                Fasilitas Termasuk
              </h2>
              <p className="text-xs font-semibold text-[#111111] leading-relaxed">
                {unit.facilities.join(' • ')}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#111111] space-y-3">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-extrabold text-2xl text-[#111111]">
                  {formatRupiah(unit.pricePerMonth)}
                </span>
                <span className="text-xs text-neutral-500 font-medium"> / bulan</span>
              </div>
              <span className="text-xs font-bold text-[#111111]">
                {unit.availableRooms > 0
                  ? `${unit.availableRooms} kamar tersedia`
                  : 'Sedang penuh'}
              </span>
            </div>

            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              disabled={unit.availableRooms === 0}
              onClick={() => {
                setBookingSuccess(false);
                setBookingOpen(true);
              }}
              className={`w-full py-3 rounded-lg border border-[#111111] font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                unit.availableRooms === 0
                  ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#22E556] to-[#4ADE80] text-[#111111] hover:brightness-95'
              }`}
            >
              <span>
                {unit.availableRooms === 0
                  ? 'Kamar Sedang Penuh'
                  : 'Ajukan Sewa Sekarang'}
              </span>
              {unit.availableRooms > 0 && <ArrowRight className="w-4 h-4" />}
            </motion.button>

            <button
              onClick={() => setChatOpen(true)}
              className="w-full py-2.5 rounded-lg bg-[#111111] text-white text-xs font-semibold hover:bg-neutral-800 flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#22E556]" />
              <span>Chat Pemilik ({unit.ownerName})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingOpen && (
          <ModalSheet onClose={() => setBookingOpen(false)} title="Pengajuan Sewa">
            {bookingSuccess ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#22E556] border border-[#111111] text-[#111111] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-xl text-[#111111]">
                  Pengajuan Berhasil Terkirim
                </h3>
                <p className="text-sm text-neutral-600 max-w-sm mx-auto">
                  Permintaan sewa untuk <strong className="text-[#111111]">{unit.name}</strong> telah diteruskan ke pemilik.
                </p>
                <div className="p-4 rounded-lg bg-[#F4F4F0] border border-[#111111] text-left text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Durasi Sewa</span>
                    <span className="font-bold text-[#111111]">{duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Tanggal Masuk</span>
                    <span className="font-bold text-[#111111]">{moveInDate}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-neutral-300">
                    <span className="text-neutral-500">Total Estimasi Awal</span>
                    <span className="font-bold text-[#111111]">
                      {formatRupiah(totalPayment)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setBookingOpen(false)}
                  className="w-full py-2.5 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] font-bold text-xs"
                >
                  Selesai
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-2">
                    Pilih Durasi Sewa
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Bulanan', 'Tahunan'].map((opt) => (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => setDuration(opt)}
                        className={`py-2 rounded-lg text-xs font-bold border transition-colors ${
                          duration === opt
                            ? 'bg-[#22E556] border-[#111111] text-[#111111]'
                            : 'bg-[#F4F4F0] border-neutral-300 text-neutral-600 hover:border-[#111111]'
                        }`}
                      >
                        {opt} {opt === 'Tahunan' && '• Hemat 5%'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                      Tanggal Masuk
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                      <input
                        type="date"
                        value={moveInDate}
                        onChange={(e) => setMoveInDate(e.target.value)}
                        required
                        className="w-full pl-10 pr-3 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] focus:outline-none focus:bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                      No. WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0812-xxxx-xxxx"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama sesuai KTP"
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Bawa motor, butuh akses parkir"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white"
                  />
                </div>

                <div className="p-4 rounded-lg bg-[#F4F4F0] border border-[#111111] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Sewa ({monthsCount} bulan)</span>
                    <span className="font-bold text-[#111111]">
                      {formatRupiah(rentSubtotal)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#111111] font-bold">
                      <span>Diskon Tahunan (5%)</span>
                      <span>-{formatRupiah(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-neutral-500 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#111111]" />
                      Deposit Keamanan
                    </span>
                    <span className="font-bold text-[#111111]">
                      {formatRupiah(unit.deposit)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-neutral-300 text-sm">
                    <span className="font-bold text-[#111111]">Total Awal</span>
                    <span className="font-bold text-[#111111] bg-[#22E556] px-2 py-0.5 rounded">
                      {formatRupiah(totalPayment)}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#22E556] border border-[#111111] hover:bg-[#18C445] text-[#111111] font-bold text-xs transition-colors"
                >
                  Konfirmasi Pengajuan Sewa
                </button>
              </form>
            )}
          </ModalSheet>
        )}
      </AnimatePresence>

      {/* Chat Modal */}
      <AnimatePresence>
        {chatOpen && (
          <ModalSheet
            onClose={() => setChatOpen(false)}
            title={`Chat • ${unit.ownerName}`}
          >
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-lg text-xs leading-relaxed border ${
                      msg.sender === 'user'
                        ? 'bg-[#22E556] text-[#111111] font-semibold border-[#111111]'
                        : 'bg-[#F4F4F0] text-[#111111] border-neutral-300'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={handleSendChat} className="flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tulis pertanyaan..."
                className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-xs text-[#111111] placeholder:text-neutral-400 focus:outline-none"
              />
              <button
                type="submit"
                className="w-10 h-10 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </ModalSheet>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ModalSheet({ title, onClose, children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#111111]/55 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white border border-[#111111] rounded-t-2xl sm:rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-base text-[#111111]">{title}</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#F4F4F0] border border-neutral-300 flex items-center justify-center text-[#111111] hover:bg-[#22E556]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}
