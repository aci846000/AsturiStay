import React from 'react';

const TONE_CLASSES = {
  amber: 'bg-white text-[#111111] border-[#111111]',
  rose: 'bg-[#111111] text-white border-[#111111]',
  emerald: 'bg-[#22E556] text-[#111111] border-[#111111]',
  sky: 'bg-white text-[#111111] border-[#111111]',
  slate: 'bg-neutral-200 text-neutral-700 border-[#111111]',
};

export function StatusBadge({ label, tone = 'emerald', showDot = true, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${
        TONE_CLASSES[tone] || TONE_CLASSES.emerald
      } ${className}`}
    >
      {showDot && (
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            tone === 'rose' ? 'bg-[#22E556]' : 'bg-[#111111]'
          }`}
        />
      )}
      {label}
    </span>
  );
}
