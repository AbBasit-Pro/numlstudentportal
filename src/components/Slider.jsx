import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Slider({
  items = [],
  renderItem,
  autoPlay = false,
  interval = 5000,
  className = '',
  showProgress = true,
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = items.length;

  useEffect(() => {
    if (current >= total && total > 0) setCurrent(0);
  }, [current, total]);

  useEffect(() => {
    if (!autoPlay || paused || total <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, paused, total, interval]);

  if (total === 0) return null;

  const prevSlide = () => setCurrent((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % total);

  return (
    <div
      className={`group relative overflow-hidden rounded-3xl ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides track */}
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {items.map((item, idx) => (
          <div
            key={item._id || item.id || idx}
            className={`w-full shrink-0 transition-opacity duration-500 ${
              idx === current ? 'opacity-100' : 'opacity-65'
            }`}
          >
            {renderItem(item, idx, idx === current)}
          </div>
        ))}
      </div>

      {total > 1 && (
        <>
          {/* Glass Arrow Buttons */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/85 text-[#4F46E5] shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-white sm:left-4 dark:border-zinc-700 dark:bg-zinc-900/85 dark:text-white dark:hover:bg-zinc-800"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/85 text-[#4F46E5] shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-white sm:right-4 dark:border-zinc-700 dark:bg-zinc-900/85 dark:text-white dark:hover:bg-zinc-800"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Bottom Controls: Slide Counter + Animated Dots + Progress Bar */}
          <div className="mt-4 flex flex-col items-center gap-2.5 px-2">
            <div className="flex items-center gap-2">
              {items.map((item, idx) => (
                <button
                  key={item._id || item.id || idx}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`relative h-2.5 overflow-hidden rounded-full transition-all duration-300 ${
                    idx === current
                      ? 'w-10 bg-[#5B3FD9]/25 dark:bg-indigo-400/25'
                      : 'w-2.5 bg-zinc-300 hover:bg-[#5B3FD9]/50 dark:bg-zinc-700 dark:hover:bg-indigo-400/60'
                  }`}
                >
                  {idx === current && showProgress && autoPlay && !paused ? (
                    <span
                      key={`bar-${current}`}
                      className="block h-full rounded-full bg-gradient-to-r from-[#5B3FD9] to-[#3B82F6] animate-progress-fill"
                      style={{ animationDuration: `${interval}ms` }}
                    />
                  ) : idx === current ? (
                    <span className="block h-full w-full rounded-full bg-gradient-to-r from-[#5B3FD9] to-[#3B82F6]" />
                  ) : null}
                </button>
              ))}
              <span className="ml-2 text-[11px] font-bold text-zinc-400 dark:text-zinc-500">
                {String(current + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
