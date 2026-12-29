import React from 'react';

export default function Ambient4D() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F5F6FA] transition-colors duration-300 dark:bg-[#141418]"
    >
      {/* 4D Morphing Aurora Orbs */}
      <div className="absolute -left-24 -top-24 h-[420px] w-[420px] bg-gradient-to-br from-[#C026D3]/25 via-[#7C3AED]/20 to-transparent blur-3xl animate-morph-4d dark:from-[#C026D3]/20 dark:via-[#7C3AED]/20" />
      <div
        className="absolute -right-20 top-1/4 h-[380px] w-[380px] bg-gradient-to-bl from-[#3B82F6]/20 via-[#06B6D4]/20 to-transparent blur-3xl animate-morph-4d dark:from-[#3B82F6]/18 dark:via-[#06B6D4]/15"
        style={{ animationDelay: '-4s' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[340px] w-[340px] bg-gradient-to-tr from-[#F59E0B]/15 via-[#EC4899]/15 to-transparent blur-3xl animate-morph-4d dark:from-[#F59E0B]/12 dark:via-[#EC4899]/14"
        style={{ animationDelay: '-7s' }}
      />

      {/* Subtle 3D Perspective Grid Floor */}
      <div className="absolute inset-x-0 bottom-0 h-[42vh] opacity-35 dark:opacity-25 perspective-grid-4d" />

      {/* Floating 3D Orbital Gyro Rings */}
      <div className="absolute right-[8%] top-[18%] hidden h-44 w-44 items-center justify-center lg:flex preserve-3d">
        <div className="absolute h-40 w-40 rounded-full border border-[#A855F7]/25 animate-spin-3d-a" />
        <div className="absolute h-32 w-32 rounded-full border border-[#3B82F6]/25 animate-spin-3d-b" />
        <div className="absolute h-20 w-20 rounded-2xl border border-[#EC4899]/25 animate-spin-3d-c" />
      </div>
    </div>
  );
}
