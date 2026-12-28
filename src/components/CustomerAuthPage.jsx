import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Lock,
  Mail,
  User,
  Phone,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
  Building2,
  Search,
} from 'lucide-react';
import img1 from '../1.png';
import img2 from '../2-Aci.png';
import brandLogo from '../assets/asturistay-logo-transparent.png';

export function CustomerAuthPage({
  accounts = [],
  onAuthSuccess,
  onRegisterAccount,
  onGuestExplore,
}) {
  const [role, setRole] = useState('penyewa'); // 'penyewa' | 'owner'
  const [tab, setTab] = useState('login'); // 'login' | 'register'
  const [showPassword, setShowPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const jumpToAuth = (targetRole, targetTab = 'login') => {
    setRole(targetRole);
    setTab(targetTab);
    setError('');
    const el = document.getElementById('auth-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();

    if (password.length < 4) {
      setError('Kata sandi minimal 4 karakter.');
      return;
    }

    if (tab === 'login') {
      const existing = accounts.find(
        (acc) => acc.email.toLowerCase() === cleanEmail
      );
      if (existing) {
        if (existing.password && existing.password !== password) {
          setError('Kata sandi tidak sesuai dengan akun ini.');
          return;
        }
        onAuthSuccess(existing);
        return;
      }

      // Allow instant login for any new email with the selected role
      const fallbackName =
        cleanEmail.split('@')[0] ||
        (role === 'owner' ? 'Pemilik Properti' : 'Penyewa Baru');
      const newUser = {
        id: `usr-${Date.now().toString().slice(-5)}`,
        name: fallbackName,
        email: cleanEmail,
        phone: role === 'owner' ? '0812-8840-1122' : '0812-0000-1111',
        password,
        role,
      };
      onRegisterAccount?.(newUser);
      onAuthSuccess(newUser);
      return;
    }

    // Register flow
    const duplicate = accounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail
    );
    if (duplicate) {
      setError('Email sudah terdaftar. Silakan masuk dengan akun tersebut.');
      return;
    }

    const newUser = {
      id: `usr-${Date.now().toString().slice(-5)}`,
      name:
        fullName.trim() ||
        (role === 'owner' ? 'Pemilik Properti' : 'Penyewa Baru'),
      email: cleanEmail,
      phone: phone.trim() || '0812-8840-1122',
      password,
      role,
    };
    onRegisterAccount?.(newUser);
    onAuthSuccess(newUser);
  };

  const handleGoogleLogin = () => {
    if (role === 'owner') {
      onAuthSuccess({
        id: 'usr-owner-1',
        name: 'Ibu Ratna Asturi',
        email: 'digitech@asturistay.id',
        phone: '0812-8840-1122',
        role: 'owner',
      });
    } else {
      onAuthSuccess({
        id: 'usr-penyewa-1',
        name: 'Upin',
        email: 'upin@asturistay.id',
        phone: '0812-8840-1122',
        role: 'penyewa',
      });
    }
  };

  const fillDemo = (targetRole) => {
    setRole(targetRole);
    setTab('login');
    setError('');
    if (targetRole === 'owner') {
      setEmail('digitech@asturistay.id');
      setPassword('1234');
    } else {
      setEmail('upin@asturistay.id');
      setPassword('1234');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-[#F4F4F0] text-black flex flex-col"
    >
      {/* Gumroad Flush Header */}
      <header className="w-full bg-white border-b border-black h-[68px] pl-5 sm:pl-8 flex items-center justify-between">
        <div className="inline-flex items-center">
          <span className="font-bold text-2xl tracking-tighter text-black">
            AsturiStay
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-black/80">
          <button onClick={onGuestExplore} className="hover:text-black">
            Jelajah Hunian
          </button>
          <button
            onClick={() => jumpToAuth('owner', 'register')}
            className="hover:text-black"
          >
            Sewakan Properti
          </button>
          <a href="#auth-section" className="hover:text-black">
            Masuk / Daftar
          </a>
        </div>

        <div className="flex items-center h-full">
          <button
            onClick={onGuestExplore}
            className="hidden sm:flex h-full px-6 border-l border-black bg-white hover:bg-[#F4F4F0] text-sm font-medium text-black items-center transition-colors"
          >
            Lihat Kos
          </button>
          <button
            onClick={() => jumpToAuth('owner', 'login')}
            className="h-full px-5 sm:px-6 border-l border-black bg-black text-white hover:bg-[#22E556] hover:text-black text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>Masuk Owner</span>
          </button>
        </div>
      </header>

      {/* Gumroad-style Centered Editorial Hero with 1.png (left) & 2.png (right) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F4F0] via-[#F7FAF6] to-[#EAF9EE] border-b border-black px-5 sm:px-8 pt-16 sm:pt-24 pb-0 lg:pb-24 text-center">
        {/* Left Edge Image (1.png) — flush on bottom border */}
        <motion.img
          src={img1}
          alt="Ilustrasi Hunian Kiri"
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block pointer-events-none select-none absolute left-2 xl:left-6 bottom-0 w-72 xl:w-[340px] h-auto object-contain"
        />

        {/* Right Edge Image (2.png) — flush on bottom border */}
        <motion.img
          src={img2}
          alt="Ilustrasi Hunian Kanan"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block pointer-events-none select-none absolute right-2 xl:right-6 bottom-0 w-72 xl:w-[340px] h-auto object-contain"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 max-w-2xl mx-auto space-y-6"
        >
          <img
            src={brandLogo}
            alt="Logo AsturiStay"
            className="w-36 sm:w-44 h-auto mx-auto object-contain"
          />
          <h1 className="font-medium text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.03] text-black">
            Cari atau sewakan kos & kontrakan, tanpa ribet.
          </h1>
          <p className="text-base sm:text-xl text-black/75 max-w-xl mx-auto leading-relaxed">
            Satu platform untuk pencari hunian yang butuh harga jelas, dan pemilik kos atau kontrakan yang ingin mengelola properti langsung dengan akun sendiri.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => jumpToAuth('penyewa', 'login')}
              className="px-6 py-3.5 rounded bg-gradient-to-r from-[#22E556] to-[#4ADE80] border border-black text-black font-semibold text-sm sm:text-base hover:brightness-95 transition-all inline-flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Masuk sebagai Penyewa</span>
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => jumpToAuth('owner', 'register')}
              className="px-6 py-3.5 rounded bg-black text-white border border-black font-semibold text-sm sm:text-base hover:bg-neutral-800 transition-colors inline-flex items-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              <span>Sewakan Kos / Kontrakan</span>
            </motion.button>
          </div>
          <div>
            <button
              type="button"
              onClick={onGuestExplore}
              className="text-xs font-semibold text-black/70 hover:text-black underline underline-offset-4"
            >
              Atau jelajahi daftar kos tanpa login terlebih dahulu →
            </button>
          </div>

          {/* Mobile/Tablet preview row for 1.png & 2.png — flush on bottom border */}
          <div className="lg:hidden grid grid-cols-2 gap-4 pt-6 max-w-md mx-auto items-end">
            <img
              src={img1}
              alt="Ilustrasi Hunian Kiri"
              className="w-full h-44 object-contain object-bottom"
            />
            <img
              src={img2}
              alt="Ilustrasi Hunian Kanan"
              className="w-full h-44 object-contain object-bottom"
            />
          </div>
        </motion.div>
      </section>

      {/* Gumroad 50/50 Split Band: Smooth Green Gradient Half + White Auth Half */}
      <section
        id="auth-section"
        className="flex-1 grid grid-cols-1 lg:grid-cols-2 border-b border-black"
      >
        {/* Left Half: Role-Aware Smooth Green Gradient */}
        <div className="bg-gradient-to-br from-[#22E556] via-[#4ADE80] to-[#A7F3D0] px-6 sm:px-12 lg:px-16 py-12 lg:py-16 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black">
          {role === 'penyewa' ? (
            <div className="max-w-md mx-auto lg:mx-0 space-y-6">
              <span className="inline-block px-3 py-1 rounded bg-black text-[#22E556] text-xs font-bold">
                Mode Penyewa
              </span>
              <h2 className="font-medium text-3xl sm:text-4xl tracking-tight leading-tight text-black">
                Kelola sewa kamar Anda dengan tenang.
              </h2>
              <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                Satu akun untuk mencari kos atau kontrakan, menyimpan hunian favorit, mengajukan sewa online, dan memantau kwitansi bulanan.
              </p>
              <ul className="space-y-3 text-sm font-medium text-black pt-2">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Transparansi biaya sewa & deposit sejak awal</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Kwitansi digital & pengingat jatuh tempo otomatis</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Tersedia di Jakarta, Bandung, Jogja & Surabaya</span>
                </li>
              </ul>
            </div>
          ) : (
            <div className="max-w-md mx-auto lg:mx-0 space-y-6">
              <span className="inline-block px-3 py-1 rounded bg-black text-[#22E556] text-xs font-bold">
                Mode Owner / Pemilik
              </span>
              <h2 className="font-medium text-3xl sm:text-4xl tracking-tight leading-tight text-black">
                Pasarkan & kelola kos atau kontrakan Anda sendiri.
              </h2>
              <p className="text-sm sm:text-base text-black/80 leading-relaxed">
                Gunakan akun pribadi Anda sebagai pemilik properti untuk mempublikasikan unit, mengatur ketersediaan kamar, dan menerima pengajuan sewa.
              </p>
              <ul className="space-y-3 text-sm font-medium text-black pt-2">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Tambah & kelola daftar kos atau kontrakan kapan saja</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Terima atau tolak pengajuan sewa calon penghuni</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />
                  <span>Pantau laporan kerusakan & status pembayaran</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Right Half: Pure White Form */}
        <div className="bg-white px-6 sm:px-12 lg:px-16 py-12 lg:py-16 flex flex-col justify-center">
          <div className="max-w-md w-full mx-auto">
            {/* Role Selector */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-neutral-500 mb-2">
                Pilih Peran Akun
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-[#F4F4F0] border border-black">
                <button
                  type="button"
                  onClick={() => {
                    setRole('penyewa');
                    setError('');
                  }}
                  className={`py-2 px-3 rounded-md text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    role === 'penyewa'
                      ? 'bg-[#22E556] text-black border border-black'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Penyewa</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRole('owner');
                    setError('');
                  }}
                  className={`py-2 px-3 rounded-md text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    role === 'owner'
                      ? 'bg-black text-[#22E556] border border-black'
                      : 'text-neutral-600 hover:text-black'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Owner Properti</span>
                </button>
              </div>
            </div>

            {/* Login / Register Tabs */}
            <div className="flex items-center gap-6 border-b border-neutral-200 mb-6">
              <button
                type="button"
                onClick={() => {
                  setTab('login');
                  setError('');
                }}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
                  tab === 'login'
                    ? 'border-black text-black'
                    : 'border-transparent text-neutral-400 hover:text-black'
                }`}
              >
                Masuk
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('register');
                  setError('');
                }}
                className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
                  tab === 'register'
                    ? 'border-black text-black'
                    : 'border-transparent text-neutral-400 hover:text-black'
                }`}
              >
                Daftar {role === 'owner' ? 'Owner' : 'Penyewa'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2.5 rounded bg-white border border-black hover:bg-[#F4F4F0] font-medium text-sm text-black flex items-center justify-center gap-2.5 transition-colors mb-4"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                />
              </svg>
              <span>
                {tab === 'login' ? 'Masuk' : 'Daftar'} dengan Google (
                {role === 'owner' ? 'Owner' : 'Penyewa'})
              </span>
            </button>

            <div className="relative flex items-center justify-center mb-4">
              <div className="border-t border-neutral-200 w-full" />
              <span className="bg-white px-3 text-xs text-neutral-400 font-medium">
                atau
              </span>
              <div className="border-t border-neutral-200 w-full" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-black mb-1.5">
                      {role === 'owner'
                        ? 'Nama Pemilik / Usaha Kos'
                        : 'Nama Lengkap'}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        required
                        placeholder={
                          role === 'owner'
                            ? 'cth: Ibu Ratna / Kos Melati'
                            : 'Nama lengkap Anda'
                        }
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded bg-white border border-black/30 focus:border-black text-sm text-black placeholder:text-neutral-400 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-black mb-1.5">
                      No. WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                      <input
                        type="tel"
                        required
                        placeholder="0812-xxxx-xxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-3.5 py-2.5 rounded bg-white border border-black/30 focus:border-black text-sm text-black placeholder:text-neutral-400 focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-black mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="nama@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded bg-white border border-black/30 focus:border-black text-sm text-black placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-black mb-1.5">
                  Kata Sandi
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Minimal 4 karakter"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 rounded bg-white border border-black/30 focus:border-black text-sm text-black placeholder:text-neutral-400 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-2.5 text-neutral-400 hover:text-black"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs font-semibold text-white bg-black rounded px-3.5 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded bg-black text-white hover:bg-[#22E556] hover:text-black border border-black font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {tab === 'login'
                    ? `Masuk sebagai ${role === 'owner' ? 'Owner' : 'Penyewa'}`
                    : `Daftar sebagai ${role === 'owner' ? 'Owner' : 'Penyewa'}`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Demo Account Hint */}
            <div className="mt-5 p-3 rounded-lg bg-[#F4F4F0] border border-black/20 flex items-center justify-between gap-2 text-[11px]">
              <div className="text-neutral-700">
                <span className="font-semibold text-black">
                  Akun Demo {role === 'owner' ? 'Owner' : 'Penyewa'}:
                </span>{' '}
                <span className="font-mono">
                  {role === 'owner'
                    ? 'digitech@asturistay.id / 1234'
                    : 'upin@asturistay.id / 1234'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => fillDemo(role)}
                className="px-2.5 py-1 rounded bg-white border border-black font-bold text-black hover:bg-[#22E556] transition-colors shrink-0"
              >
                Isi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gumroad Black Footer */}
      <footer className="bg-black text-white py-8 px-6 text-center">
        <p className="text-xs text-neutral-400">
          AsturiStay — Sistem Informasi Manajemen Kos & Kontrakan
        </p>
      </footer>
    </motion.div>
  );
}
