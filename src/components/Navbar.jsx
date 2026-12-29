import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Sun,
  Moon,
  Bell,
  Home,
  GraduationCap,
  UserCog,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useProfile } from '../context/ProfileContext';
import Logo from './Logo';

const navLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/courses', label: 'Courses', icon: GraduationCap },
  { to: '/profile', label: 'Profile', icon: UserCog },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { photo, initials, studentName } = useProfile();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/90 text-zinc-900 backdrop-blur-md transition-colors duration-300 dark:border-zinc-800/80 dark:bg-[#191919]/90 dark:text-zinc-100">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 md:hidden dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="transition-transform duration-200 hover:scale-[1.02]"
            >
              <Logo light={isDark} />
            </Link>
          </div>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-zinc-100/80 p-1 md:flex dark:border-zinc-800 dark:bg-[#242424]">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-[#C026D3] to-[#7C3AED] text-white shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark and white theme"
              title={isDark ? 'Switch to White Theme' : 'Switch to Dark Theme'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:scale-105 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#262626] dark:text-amber-300 dark:hover:bg-zinc-700"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Link
              to="/courses"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:scale-105 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#262626] dark:text-zinc-200 dark:hover:bg-zinc-700"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-[#262626]" />
            </Link>

            <Link
              to="/profile"
              aria-label={studentName}
              className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#F59E0B] to-[#EC4899] text-xs font-extrabold text-white shadow-sm ring-2 ring-white transition hover:scale-105 dark:ring-zinc-700"
            >
              {photo ? (
                <img src={photo} alt={studentName} className="h-full w-full object-cover" />
              ) : (
                initials
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav className="border-t border-zinc-200 bg-white px-4 pb-4 pt-2 md:hidden dark:border-zinc-800 dark:bg-[#191919] animate-fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      active
                        ? 'bg-gradient-to-r from-[#C026D3] to-[#7C3AED] text-white'
                        : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Mobile Bottom Tab Bar matching screenshot */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 backdrop-blur-md md:hidden dark:border-zinc-800 dark:bg-[#171717]/95">
        <div className="mx-auto grid max-w-md grid-cols-3 px-4 py-2.5">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`flex flex-col items-center gap-1 rounded-xl py-1 text-[11px] font-bold transition ${
                  active
                    ? 'text-[#A855F7] dark:text-[#C084FC]'
                    : 'text-zinc-400 hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
