import React from 'react';
import Lottie from 'lottie-react';

export default function LottiePlayer({ animationData, className = 'w-64 h-64', loop = true }) {
  return (
    <div className={`flex items-center justify-center select-none pointer-events-none ${className}`}>
      <Lottie animationData={animationData} loop={loop} className="w-full h-full" />
    </div>
  );
}
