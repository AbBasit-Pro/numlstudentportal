import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white pb-20 md:pb-0 dark:border-zinc-800 dark:bg-zinc-950 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <Logo />
          <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            NUML Rawalpindi • Web Engineering II (SEWE-467-L) • Fall 2026
          </p>
        </div>
        <div className="flex items-center gap-5 text-xs font-bold">
          <Link to="/" className="text-zinc-600 hover:text-[#5B3FD9] dark:text-zinc-400 dark:hover:text-indigo-400 transition">
            Home
          </Link>
          <Link to="/profile" className="text-zinc-600 hover:text-[#5B3FD9] dark:text-zinc-400 dark:hover:text-indigo-400 transition">
            Student Profile
          </Link>
          <Link to="/courses" className="text-zinc-600 hover:text-[#5B3FD9] dark:text-zinc-400 dark:hover:text-indigo-400 transition">
            Courses
          </Link>
        </div>
      </div>
    </footer>
  );
}
