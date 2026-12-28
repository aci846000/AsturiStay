import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, EyeOff, Lock, User, Shield } from 'lucide-react';

export function AdminAuthModal({ isOpen, onClose, onAdminSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (username.trim() === 'admin' && password === 'asturi123') {
      setUsername('');
      setPassword('');
      onAdminSuccess();
      onClose();
    } else {
      setError('Username atau password admin salah.');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-[#111111]/55 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.96, opacity: 0, y: 10 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-sm rounded-xl bg-white border border-[#111111] overflow-hidden"
        >
          <div className="px-6 py-4 bg-[#111111] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#22E556] text-[#111111] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-bold text-sm">Login Panel Admin</h2>
                <p className="text-[11px] text-neutral-300">
                  Khusus pengelola properti
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-md bg-white/15 flex items-center justify-center text-white hover:bg-[#22E556] hover:text-[#111111] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg bg-[#F4F4F0] border border-[#111111]/30 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#111111] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#F4F4F0] border border-[#111111]/30 focus:border-[#111111] text-sm text-[#111111] placeholder:text-neutral-400 focus:outline-none focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-2.5 text-neutral-500 hover:text-[#111111]"
                >
                  {showPass ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-xs font-semibold text-white bg-[#111111] rounded-lg px-3.5 py-2">
                {error}
              </p>
            )}

            <div className="px-3.5 py-2 rounded-lg bg-[#F4F4F0] border border-[#111111]/20 text-[11px] text-[#111111] flex items-center justify-between">
              <span>Akun demo:</span>
              <span className="font-mono font-bold">admin / asturi123</span>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#22E556] border border-[#111111] hover:bg-[#18C445] font-bold text-xs text-[#111111] transition-colors"
            >
              Masuk ke Panel Admin
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
