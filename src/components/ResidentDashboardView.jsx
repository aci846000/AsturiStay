import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarClock,
  Receipt,
  Wrench,
  CheckCircle2,
  X,
  Send,
  KeyRound,
  ClipboardList,
  Phone,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { formatRupiah } from '../data/mockKos';
import { StatusBadge } from './Badge';

export function ResidentDashboardView({
  residentData,
  currentUser,
  bookingRequests = [],
  damageReports,
  onPayInvoice,
  onSubmitReport,
}) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [category, setCategory] = useState('Kelistrikan / AC');
  const [description, setDescription] = useState('');
  const [reportSent, setReportSent] = useState(false);
  const [extendNotice, setExtendNotice] = useState(false);

  const displayName = currentUser?.name || residentData.tenantName;

  const myBookings = bookingRequests.filter(
    (b) =>
      !currentUser?.name ||
      b.applicantName.toLowerCase() === currentUser.name.toLowerCase() ||
      b.phone === currentUser.phone
  );

  const handleExtendRequest = () => {
    setExtendNotice(true);
    setTimeout(() => setExtendNotice(false), 3500);
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    onSubmitReport({
      reporter: `${displayName} (${residentData.roomNumber})`,
      unitName: residentData.unitName,
      category,
      description: description.trim(),
    });
    setDescription('');
    setReportSent(true);
    setTimeout(() => setReportSent(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-28 md:pb-16 space-y-8"
    >
      {/* Active Room Summary */}
      <section className="rounded-xl bg-[#111111] text-white border border-[#111111] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#22E556]">
              <KeyRound className="w-3.5 h-3.5" />
              <span>Portal Penghuni • {displayName}</span>
            </div>
            <h1 className="font-bold text-2xl sm:text-3xl text-white">
              {residentData.unitName}
            </h1>
            <p className="text-sm text-neutral-300">
              {residentData.roomNumber} • Mulai huni {residentData.checkInDate}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExtendRequest}
              className="px-3.5 py-1.5 rounded-lg bg-[#22E556] text-[#111111] text-xs font-bold inline-flex items-center gap-1.5 hover:brightness-95 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{extendNotice ? 'Permintaan Perpanjang Terkirim!' : 'Perpanjang Sewa'}</span>
            </button>
            <StatusBadge label="Penghuni Aktif" tone="emerald" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/15">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-neutral-400 font-semibold">
                Jatuh Tempo Berikutnya
              </p>
              <p className="font-bold text-xl text-white mt-0.5">
                {residentData.dueDate}
              </p>
            </div>
            <span className="px-3 py-1 rounded-md bg-[#22E556] text-[#111111] text-xs font-bold">
              H-{residentData.daysRemaining}
            </span>
          </div>

          <div className="flex items-center justify-between sm:pl-6 sm:border-l sm:border-white/15">
            <div>
              <p className="text-xs text-neutral-400 font-semibold">
                Tarif Sewa Bulanan
              </p>
              <p className="font-bold text-xl text-[#22E556] mt-0.5">
                {formatRupiah(residentData.monthlyRent)}
              </p>
            </div>
            <CalendarClock className="w-5 h-5 text-[#22E556]" />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Billing History */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-[#111111]">
            <Receipt className="w-4 h-4 text-[#111111]" />
            <h2 className="font-bold text-base text-[#111111]">
              Riwayat Tagihan & Kwitansi
            </h2>
          </div>

          <div className="divide-y divide-neutral-200 bg-white rounded-xl border border-[#111111] overflow-hidden">
            {residentData.invoices.map((inv) => {
              const isPaid = inv.status === 'Lunas';
              return (
                <div
                  key={inv.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm text-[#111111]">
                      {inv.period}{' '}
                      <span className="text-xs font-normal text-neutral-500">
                        • {inv.id}
                      </span>
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      Jatuh tempo {inv.dueDate} • {formatRupiah(inv.amount)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge
                      label={inv.status}
                      tone={isPaid ? 'emerald' : 'rose'}
                    />
                    {isPaid ? (
                      <button
                        onClick={() => setSelectedInvoice(inv)}
                        className="px-3 py-1.5 rounded-lg bg-[#F4F4F0] hover:bg-[#22E556] border border-[#111111] text-xs font-bold text-[#111111] transition-colors"
                      >
                        Kwitansi
                      </button>
                    ) : (
                      <button
                        onClick={() => onPayInvoice(inv.id)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold hover:bg-[#18C445]"
                      >
                        Bayar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Damage Report */}
        <section className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-[#111111]">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#111111]" />
              <h2 className="font-bold text-base text-[#111111]">
                Lapor Kerusakan
              </h2>
            </div>
            {reportSent && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#111111] bg-[#22E556] px-2.5 py-0.5 rounded-md border border-[#111111]">
                <CheckCircle2 className="w-3.5 h-3.5" /> Terkirim
              </span>
            )}
          </div>

          <form
            onSubmit={handleReportSubmit}
            className="rounded-xl bg-white border border-[#111111] p-5 space-y-3"
          >
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-xs font-semibold text-[#111111] focus:outline-none"
            >
              <option value="Kelistrikan / AC">Kelistrikan / AC</option>
              <option value="Sanitasi">Sanitasi / Air</option>
              <option value="Furnitur">Furnitur / Kunci</option>
              <option value="Internet / WiFi">Internet / WiFi</option>
            </select>

            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan keluhan kamar secara singkat..."
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-xs text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white resize-none"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#22E556] border border-[#111111] hover:bg-[#18C445] text-[#111111] font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim Laporan</span>
            </button>
          </form>

          <div className="space-y-2">
            {damageReports.slice(0, 3).map((rep) => (
              <div
                key={rep.id}
                className="py-2.5 px-3 rounded-lg bg-white border border-neutral-300 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#111111] truncate">{rep.category}</p>
                  <p className="text-neutral-500 truncate">{rep.description}</p>
                </div>
                <StatusBadge
                  label={rep.status}
                  tone={rep.status === 'Selesai' ? 'emerald' : 'amber'}
                  showDot={false}
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Status Pengajuan Sewa Saya */}
      <section className="space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-[#111111]">
          <div className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#111111]" />
            <h2 className="font-bold text-base text-[#111111]">
              Status Pengajuan Sewa Anda
            </h2>
          </div>
          <span className="text-xs font-semibold text-neutral-500">
            {myBookings.length} pengajuan
          </span>
        </div>

        {myBookings.length === 0 ? (
          <div className="rounded-xl bg-white border border-neutral-300 p-5 text-xs text-neutral-600">
            Belum ada pengajuan sewa baru. Jelajahi daftar kos atau kontrakan untuk mengajukan sewa unit baru.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {myBookings.map((req) => (
              <div
                key={req.id}
                className="rounded-xl bg-white border border-[#111111] p-4 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <span className="text-[11px] font-semibold text-neutral-400">
                    {req.id} • Masuk {req.moveInDate}
                  </span>
                  <h3 className="font-bold text-sm text-[#111111] truncate">
                    {req.unitName}
                  </h3>
                  <p className="text-xs text-neutral-600">
                    {req.duration} • {formatRupiah(req.totalEstimate)}
                  </p>
                </div>
                <StatusBadge
                  label={req.status}
                  tone={
                    req.status === 'Diterima'
                      ? 'emerald'
                      : req.status === 'Ditolak'
                      ? 'rose'
                      : 'amber'
                  }
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Kontak Pemilik & Tata Tertib */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl bg-white border border-[#111111] p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#111111]">
            <Phone className="w-4 h-4" />
            <span>Kontak Pemilik Kos</span>
          </div>
          <p className="font-bold text-base text-[#111111]">Ibu Ratna Asturi</p>
          <p className="text-xs text-neutral-600">
            WhatsApp: 0812-8840-1122 • Jam respons 08.00–20.00 WIB
          </p>
        </div>

        <div className="rounded-xl bg-white border border-[#111111] p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-[#111111]">
            <ShieldCheck className="w-4 h-4" />
            <span>Ringkasan Tata Tertib Hunian</span>
          </div>
          <ul className="text-xs text-neutral-600 space-y-1 list-disc list-inside">
            <li>Jam bertamu maksimal pukul 22.00 WIB di area ruang tamu.</li>
            <li>Dilarang merokok di dalam kamar & area tertutup.</li>
            <li>Pembayaran sewa paling lambat setiap tanggal 12.</li>
          </ul>
        </div>
      </section>

      {/* Receipt Modal */}
      <AnimatePresence>
        {selectedInvoice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedInvoice(null)}
            className="fixed inset-0 z-50 bg-[#111111]/55 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-xl bg-white border border-[#111111] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-base text-[#111111]">
                  Kwitansi Digital
                </span>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="w-8 h-8 rounded-lg bg-[#F4F4F0] border border-neutral-300 flex items-center justify-center text-[#111111] hover:bg-[#22E556]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="py-4 border-y border-neutral-200 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">No. Referensi</span>
                  <span className="font-bold text-[#111111]">{selectedInvoice.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Penghuni</span>
                  <span className="font-bold text-[#111111]">{displayName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Unit</span>
                  <span className="font-bold text-[#111111]">{residentData.unitName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Periode</span>
                  <span className="font-bold text-[#111111]">{selectedInvoice.period}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Metode</span>
                  <span className="font-bold text-[#111111]">{selectedInvoice.method}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200 text-sm">
                  <span className="font-bold text-[#111111]">Total Dibayar</span>
                  <span className="font-bold text-[#111111] bg-[#22E556] px-2 py-0.5 rounded">
                    {formatRupiah(selectedInvoice.amount)}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <StatusBadge label="Lunas" tone="emerald" />
                <span className="text-[11px] font-semibold text-neutral-400">
                  AsturiStay Verified
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
