import React from 'react';

export default function Logo({ compact = false, light = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Custom University Shield + Orbital Ring SVG Emblem */}
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl p-1 shadow-sm ${
          light
            ? 'bg-gradient-to-br from-[#C026D3]/30 to-[#7C3AED]/30 ring-1 ring-purple-400/40'
            : 'bg-gradient-to-br from-[#C026D3] to-[#7C3AED] ring-1 ring-purple-500/30'
        }`}
      >
        <svg viewBox="0 0 48 48" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="numlGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#c7d2fe" />
            </linearGradient>
          </defs>
          {/* Shield base */}
          <path
            d="M24 4L40 10V23C40 33 32.8 40.5 24 44C15.2 40.5 8 33 8 23V10L24 4Z"
            fill="url(#numlGrad)"
            fillOpacity="0.96"
          />
          {/* Graduation cap */}
          <path d="M24 14L35 19.5L24 25L13 19.5L24 14Z" fill="#5B3FD9" />
          <path
            d="M17.5 22.8V28C17.5 29.8 20.4 31.5 24 31.5C27.6 31.5 30.5 29.8 30.5 28V22.8L24 26L17.5 22.8Z"
            fill="#3B82F6"
          />
          <circle cx="34.5" cy="24.5" r="1.7" fill="#F59E0B" />
          <path d="M34.5 19.5V23.2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      {!compact && (
        <div className="leading-tight">
          <div
            className={`text-base font-extrabold tracking-tight sm:text-lg ${
              light ? 'text-white' : 'text-zinc-900 dark:text-white'
            }`}
          >
            NUML Portal
          </div>
          <div
            className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
              light ? 'text-indigo-100/90' : 'text-[#5B3FD9] dark:text-indigo-400'
            }`}
          >
            Software Engg.
          </div>
        </div>
      )}
    </div>
  );
}
