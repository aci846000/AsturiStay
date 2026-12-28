import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Check,
  X,
  Building2,
  ClipboardList,
  Wrench,
  Compass,
  Pencil,
  Trash2,
  Receipt,
  Search,
  Bell,
} from 'lucide-react';
import { CATEGORIES, formatRupiah } from '../data/mockKos';
import { StatusBadge } from './Badge';

export function OwnerAdminView({
  currentUser,
  units,
  bookingRequests,
  damageReports,
  residentData,
  onToggleUnitStatus,
  onAddUnit,
  onUpdateUnit,
  onDeleteUnit,
  onHandleBooking,
  onUpdateReportStatus,
  onPreviewExplore,
}) {
  const [activeTab, setActiveTab] = useState('rooms');
  const [addOpen, setAddOpen] = useState(false);
  const [roomSearch, setRoomSearch] = useState('');
  const [editingUnitId, setEditingUnitId] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editRooms, setEditRooms] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [remindedIds, setRemindedIds] = useState([]);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Kos Putri');
  const [newLocation, setNewLocation] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newRooms, setNewRooms] = useState('2');
  const [newDescription, setNewDescription] = useState('');
  const [newFacilities, setNewFacilities] = useState(
    'WiFi Fiber, AC, KM Dalam'
  );

  const myUnits = useMemo(() => {
    const email = currentUser?.email?.toLowerCase();
    if (!email) return units;
    return units.filter((u) => u.ownerEmail?.toLowerCase() === email);
  }, [units, currentUser]);

  const filteredMyUnits = useMemo(() => {
    const q = roomSearch.trim().toLowerCase();
    if (!q) return myUnits;
    return myUnits.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.location.toLowerCase().includes(q) ||
        u.category.toLowerCase().includes(q)
    );
  }, [myUnits, roomSearch]);

  const myUnitIds = useMemo(() => new Set(myUnits.map((u) => u.id)), [myUnits]);
  const myUnitNames = useMemo(
    () => new Set(myUnits.map((u) => u.name)),
    [myUnits]
  );

  const myBookings = useMemo(
    () => bookingRequests.filter((b) => myUnitIds.has(b.unitId)),
    [bookingRequests, myUnitIds]
  );

  const myReports = useMemo(
    () => damageReports.filter((r) => myUnitNames.has(r.unitName)),
    [damageReports, myUnitNames]
  );

  const totalUnits = myUnits.length;
  const occupiedCount = myUnits.filter((u) => u.availableRooms === 0).length;
  const pendingBookings = myBookings.filter(
    (b) => b.status === 'Menunggu'
  ).length;
  const monthlyIncome = myUnits
    .filter((u) => u.availableRooms === 0 || u.status === 'Terpopuler')
    .reduce((sum, u) => sum + u.pricePerMonth, 0);

  const startEdit = (unit) => {
    setEditingUnitId(unit.id);
    setEditPrice(String(unit.pricePerMonth));
    setEditRooms(String(unit.availableRooms));
    setEditLocation(unit.location);
  };

  const handleSaveEdit = (e, unitId) => {
    e.preventDefault();
    onUpdateUnit?.(unitId, {
      pricePerMonth: Number(editPrice) || 1000000,
      availableRooms: Math.max(0, Number(editRooms) || 0),
      location: editLocation.trim() || 'Jakarta Selatan',
    });
    setEditingUnitId(null);
  };

  const handleCreateUnit = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice) return;
    onAddUnit({
      name: newName.trim(),
      shortName: newName.trim().slice(0, 22),
      category: newCategory,
      location: newLocation.trim() || 'Jakarta Selatan',
      pricePerMonth: Number(newPrice),
      availableRooms: Number(newRooms) || 1,
      description: newDescription.trim(),
      facilities: newFacilities
        .split(',')
        .map((f) => f.trim())
        .filter(Boolean),
    });
    setNewName('');
    setNewLocation('');
    setNewPrice('');
    setNewRooms('2');
    setNewDescription('');
    setAddOpen(false);
  };

  const handleSendReminder = (invId) => {
    if (!remindedIds.includes(invId)) {
      setRemindedIds((prev) => [...prev, invId]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-28 md:pb-16 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 rounded-md bg-[#22E556] border border-[#111111] text-[11px] font-bold text-[#111111]">
            Dasbor Owner • {currentUser?.name}
          </span>
          <h1 className="font-bold text-2xl sm:text-3xl text-[#111111] mt-2">
            Kelola Kos & Kontrakan Anda
          </h1>
          <p className="text-xs text-neutral-600 mt-0.5">
            Akun pemilik: {currentUser?.email} • {currentUser?.phone}
          </p>
        </div>

        <button
          onClick={onPreviewExplore}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-[#111111] border border-[#111111] text-xs font-bold hover:bg-[#22E556] transition-colors"
        >
          <Compass className="w-3.5 h-3.5" />
          <span>Lihat Halaman Pencarian</span>
        </button>
      </div>

      {/* Unified Summary Strip */}
      <section className="rounded-xl bg-white border border-[#111111] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#111111]/15">
        <div className="p-4 sm:p-5">
          <span className="text-xs font-semibold text-neutral-500">
            Properti Saya
          </span>
          <p className="font-bold text-2xl text-[#111111] mt-1">{totalUnits}</p>
        </div>
        <div className="p-4 sm:p-5">
          <span className="text-xs font-semibold text-neutral-500">
            Terisi Penuh
          </span>
          <p className="font-bold text-2xl text-[#111111] mt-1">
            {occupiedCount}
          </p>
        </div>
        <div className="p-4 sm:p-5 bg-[#22E556]/25">
          <span className="text-xs font-semibold text-[#111111]">
            Estimasi Pemasukan
          </span>
          <p className="font-bold text-2xl text-[#111111] mt-1 truncate">
            {formatRupiah(monthlyIncome)}
          </p>
        </div>
        <div className="p-4 sm:p-5">
          <span className="text-xs font-semibold text-neutral-500">
            Menunggu Konfirmasi
          </span>
          <p className="font-bold text-2xl text-[#111111] mt-1">
            {pendingBookings}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar border-b border-neutral-300 pb-3">
        <TabPill
          active={activeTab === 'rooms'}
          onClick={() => setActiveTab('rooms')}
          icon={<Building2 className="w-3.5 h-3.5" />}
          label={`Properti Saya (${myUnits.length})`}
        />
        <TabPill
          active={activeTab === 'bookings'}
          onClick={() => setActiveTab('bookings')}
          icon={<ClipboardList className="w-3.5 h-3.5" />}
          label={`Pengajuan Sewa (${myBookings.length})`}
        />
        <TabPill
          active={activeTab === 'reports'}
          onClick={() => setActiveTab('reports')}
          icon={<Wrench className="w-3.5 h-3.5" />}
          label={`Laporan Kerusakan (${myReports.length})`}
        />
        <TabPill
          active={activeTab === 'billing'}
          onClick={() => setActiveTab('billing')}
          icon={<Receipt className="w-3.5 h-3.5" />}
          label="Tagihan & Pemasukan"
        />
      </div>

      {/* Tab 1: Properti Saya */}
      {activeTab === 'rooms' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={roomSearch}
                onChange={(e) => setRoomSearch(e.target.value)}
                placeholder="Cari properti Anda..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-white border border-[#111111]/40 focus:border-[#111111] text-xs text-[#111111] focus:outline-none"
              />
            </div>

            <button
              onClick={() => setAddOpen((v) => !v)}
              className="px-4 py-2 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#18C445] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Kos / Kontrakan</span>
            </button>
          </div>

          <AnimatePresence>
            {addOpen && (
              <motion.form
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                onSubmit={handleCreateUnit}
                className="overflow-hidden rounded-xl bg-white border border-[#111111] p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-[#111111]">
                    Publikasikan Kos / Kontrakan Baru
                  </span>
                  <button
                    type="button"
                    onClick={() => setAddOpen(false)}
                    className="text-neutral-500 hover:text-[#111111]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Nama Unit (cth: Kos Melati Senopati)"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                  />
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm font-semibold text-[#111111] focus:outline-none"
                  >
                    {CATEGORIES.filter((c) => c !== 'Semua').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder="Lokasi (cth: Senopati, Jakarta Selatan)"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      required
                      min={500000}
                      step={50000}
                      placeholder="Harga / bln (Rp)"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                    />
                    <input
                      type="number"
                      required
                      min={1}
                      max={50}
                      placeholder="Jml Kamar"
                      value={newRooms}
                      onChange={(e) => setNewRooms(e.target.value)}
                      className="px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Fasilitas (pisahkan dengan koma)"
                    value={newFacilities}
                    onChange={(e) => setNewFacilities(e.target.value)}
                    className="sm:col-span-2 px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    placeholder="Deskripsi singkat kos atau kontrakan Anda..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className="sm:col-span-2 px-4 py-2.5 rounded-lg bg-[#F4F4F0] border border-neutral-300 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold hover:bg-[#18C445]"
                >
                  Terbitkan ke Halaman Pencarian
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {filteredMyUnits.length === 0 ? (
            <div className="rounded-xl bg-white border border-[#111111] p-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-[#22E556]/30 border border-[#111111] flex items-center justify-center mx-auto">
                <Building2 className="w-6 h-6 text-[#111111]" />
              </div>
              <h3 className="font-bold text-base text-[#111111]">
                {myUnits.length === 0
                  ? 'Belum ada properti yang terdaftar'
                  : 'Properti tidak ditemukan'}
              </h3>
              <p className="text-xs text-neutral-600 max-w-md mx-auto">
                {myUnits.length === 0
                  ? 'Tambahkan kos atau kontrakan pertama Anda agar calon penyewa dapat melihat dan mengajukan sewa secara langsung.'
                  : 'Coba ubah kata kunci pencarian Anda.'}
              </p>
              {myUnits.length === 0 && (
                <button
                  onClick={() => setAddOpen(true)}
                  className="px-5 py-2.5 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah Properti Pertama</span>
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-neutral-200 rounded-xl bg-white border border-[#111111] overflow-hidden">
              {filteredMyUnits.map((u) => {
                const isOccupied = u.availableRooms === 0;
                const isEditing = editingUnitId === u.id;
                return (
                  <div key={u.id} className="p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold text-neutral-500">
                          {u.category} • {u.availableRooms} kamar kosong
                        </span>
                        <h3 className="font-bold text-base text-[#111111] truncate">
                          {u.name}
                        </h3>
                        <p className="text-xs text-neutral-600 truncate mt-0.5">
                          {u.location} • {formatRupiah(u.pricePerMonth)}/bln
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() =>
                            isEditing ? setEditingUnitId(null) : startEdit(u)
                          }
                          title="Edit properti"
                          className="p-2 rounded-lg border border-neutral-300 hover:border-[#111111] bg-[#F4F4F0] text-[#111111] transition-colors"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onDeleteUnit?.(u.id)}
                          title="Hapus properti"
                          className="p-2 rounded-lg border border-neutral-300 hover:border-[#111111] hover:bg-black hover:text-white bg-[#F4F4F0] text-[#111111] transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onToggleUnitStatus(u.id)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border border-[#111111] transition-colors ${
                            isOccupied
                              ? 'bg-neutral-200 text-neutral-700 hover:bg-[#22E556] hover:text-[#111111]'
                              : 'bg-[#22E556] text-[#111111] hover:bg-[#111111] hover:text-white'
                          }`}
                        >
                          {isOccupied ? 'Terisi' : 'Tersedia'}
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <form
                        onSubmit={(e) => handleSaveEdit(e, u.id)}
                        className="p-3 rounded-lg bg-[#F4F4F0] border border-[#111111]/30 grid grid-cols-1 sm:grid-cols-4 gap-2 items-end"
                      >
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                            Lokasi
                          </label>
                          <input
                            type="text"
                            value={editLocation}
                            onChange={(e) => setEditLocation(e.target.value)}
                            className="w-full px-3 py-1.5 rounded bg-white border border-neutral-300 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                            Harga / bln (Rp)
                          </label>
                          <input
                            type="number"
                            min={100000}
                            step={50000}
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            className="w-full px-3 py-1.5 rounded bg-white border border-neutral-300 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-600 mb-1">
                            Kamar Kosong
                          </label>
                          <input
                            type="number"
                            min={0}
                            max={50}
                            value={editRooms}
                            onChange={(e) => setEditRooms(e.target.value)}
                            className="w-full px-3 py-1.5 rounded bg-white border border-neutral-300 text-xs"
                          />
                        </div>
                        <button
                          type="submit"
                          className="px-4 py-1.5 rounded bg-[#22E556] border border-[#111111] text-xs font-bold text-[#111111]"
                        >
                          Simpan Perubahan
                        </button>
                      </form>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Tab 2: Pengajuan Sewa */}
      {activeTab === 'bookings' && (
        <section className="divide-y divide-neutral-200 rounded-xl bg-white border border-[#111111] overflow-hidden">
          {myBookings.length === 0 ? (
            <div className="p-8 text-center text-xs text-neutral-500">
              Belum ada pengajuan sewa masuk untuk properti Anda.
            </div>
          ) : (
            myBookings.map((req) => (
              <div
                key={req.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-neutral-400">
                      {req.id}
                    </span>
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
                  <h3 className="font-bold text-base text-[#111111]">
                    {req.applicantName} — {req.unitName}
                  </h3>
                  <p className="text-xs text-neutral-600">
                    {req.duration} • Masuk {req.moveInDate} • WA: {req.phone}
                  </p>
                  {req.note && req.note !== '-' && (
                    <p className="text-xs text-neutral-500 italic">
                      Catatan: &ldquo;{req.note}&rdquo;
                    </p>
                  )}
                  <p className="text-xs font-bold text-[#111111]">
                    Estimasi: {formatRupiah(req.totalEstimate)}
                  </p>
                </div>

                {req.status === 'Menunggu' && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onHandleBooking(req.id, 'Diterima')}
                      className="px-4 py-2 rounded-lg bg-[#22E556] border border-[#111111] text-[#111111] text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Terima
                    </button>
                    <button
                      onClick={() => onHandleBooking(req.id, 'Ditolak')}
                      className="px-4 py-2 rounded-lg bg-[#111111] border border-[#111111] text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" /> Tolak
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </section>
      )}

      {/* Tab 3: Laporan Kerusakan */}
      {activeTab === 'reports' && (
        <section className="divide-y divide-neutral-200 rounded-xl bg-white border border-[#111111] overflow-hidden">
          {myReports.length === 0 ? (
            <div className="p-8 text-center text-xs text-neutral-500">
              Tidak ada laporan kerusakan untuk properti Anda.
            </div>
          ) : (
            myReports.map((rep) => (
              <div
                key={rep.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#111111]">
                      {rep.category}
                    </span>
                    <span className="text-xs text-neutral-400">
                      • {rep.date}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#111111]">
                    {rep.unitName} — {rep.reporter}
                  </h3>
                  <p className="text-xs text-neutral-600">{rep.description}</p>
                </div>

                <button
                  onClick={() =>
                    onUpdateReportStatus(
                      rep.id,
                      rep.status === 'Selesai' ? 'Diproses' : 'Selesai'
                    )
                  }
                  className={`px-4 py-2 rounded-lg text-xs font-bold border border-[#111111] shrink-0 transition-colors ${
                    rep.status === 'Selesai'
                      ? 'bg-[#22E556] text-[#111111]'
                      : 'bg-[#F4F4F0] text-[#111111]'
                  }`}
                >
                  {rep.status}
                </button>
              </div>
            ))
          )}
        </section>
      )}

      {/* Tab 4: Tagihan & Pemasukan */}
      {activeTab === 'billing' && (
        <section className="space-y-4">
          <div className="rounded-xl bg-white border border-[#111111] divide-y divide-neutral-200 overflow-hidden">
            {residentData?.invoices?.map((inv) => {
              const isPaid = inv.status === 'Lunas';
              const isReminded = remindedIds.includes(inv.id);
              return (
                <div
                  key={inv.id}
                  className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-bold text-sm text-[#111111]">
                      {residentData.tenantName} • {residentData.unitName}
                    </p>
                    <p className="text-xs text-neutral-500 mt-0.5">
                      {inv.period} ({inv.id}) • Jatuh tempo {inv.dueDate} •{' '}
                      <span className="font-semibold text-[#111111]">
                        {formatRupiah(inv.amount)}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <StatusBadge
                      label={inv.status}
                      tone={isPaid ? 'emerald' : 'rose'}
                    />
                    {!isPaid && (
                      <button
                        onClick={() => handleSendReminder(inv.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#F4F4F0] hover:bg-[#22E556] border border-[#111111] text-xs font-bold text-[#111111] inline-flex items-center gap-1.5 transition-colors"
                      >
                        <Bell className="w-3.5 h-3.5" />
                        <span>
                          {isReminded ? 'Pengingat Terkirim' : 'Kirim Pengingat'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </motion.div>
  );
}

function TabPill({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap inline-flex items-center gap-2 border transition-colors ${
        active
          ? 'bg-[#111111] text-[#22E556] border-[#111111]'
          : 'bg-white border-neutral-300 text-[#111111] hover:border-[#111111]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
