import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ChevronRight,
  Camera,
  TrendingUp,
  MessageSquare,
  Calendar,
  ListTodo,
  BookMarked,
  DollarSign,
  PlaySquare,
  StickyNote,
  BookOpen,
  Newspaper,
  Megaphone,
  Briefcase,
  FolderKanban,
  Users,
  Award,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { api } from '../services/api';
import { PORTAL_SLIDES } from '../data/mockData';
import { useProfile } from '../context/ProfileContext';
import Slider from './Slider';
import LottiePlayer from './LottiePlayer';
import Tilt3D from './Tilt3D';
import portalHeroAnim from '../assets/lottie/portalHero.json';
import studentBadgeAnim from '../assets/lottie/studentBadge.json';
import coursesOrbitAnim from '../assets/lottie/coursesOrbit.json';
import sparklePulseAnim from '../assets/lottie/sparklePulse.json';

const launcherItems = [
  { title: 'Marks', icon: TrendingUp, color: 'text-amber-500 dark:text-amber-400', to: '/courses' },
  { title: 'Attendance', icon: MessageSquare, color: 'text-violet-500 dark:text-violet-400', to: '/profile' },
  { title: 'Time Table', icon: Calendar, color: 'text-teal-500 dark:text-teal-400', to: '/courses' },
  { title: 'To-Do', icon: ListTodo, color: 'text-rose-500 dark:text-rose-400', to: '/courses' },
  { title: 'Subjects', icon: BookMarked, color: 'text-pink-500 dark:text-pink-400', to: '/courses' },
  { title: 'Finance', icon: DollarSign, color: 'text-emerald-500 dark:text-emerald-400', to: '/profile' },
  { title: 'Recordings', icon: PlaySquare, color: 'text-blue-500 dark:text-blue-400', to: '/courses' },
  { title: 'Notes', icon: StickyNote, color: 'text-orange-500 dark:text-orange-400', to: '/courses' },
  { title: 'Assignment', icon: BookOpen, color: 'text-yellow-500 dark:text-yellow-400', to: '/courses' },
];

const reminders = [
  {
    title: 'SEWE-467 - End Term Assignment',
    due: 'Due 5:00 PM',
    to: '/courses',
  },
  {
    title: 'Give Feedbacks',
    due: 'Due 8:00 PM',
    to: '/profile',
  },
  {
    title: 'MongoDB Atlas Lab Demonstration',
    due: 'Tomorrow 10:00 AM',
    to: '/profile',
  },
];

const whatsNewCards = [
  {
    title: 'News',
    icon: Newspaper,
    bg: 'bg-[#F472B6]',
    to: '/courses',
  },
  {
    title: 'Important Notices',
    icon: Megaphone,
    bg: 'bg-[#60A5FA]',
    to: '/courses',
  },
  {
    title: 'Job Posting',
    icon: Briefcase,
    bg: 'bg-[#FB923C]',
    to: '/profile',
  },
  {
    title: 'Resource Center',
    icon: FolderKanban,
    bg: 'bg-[#4ADE80]',
    to: '/courses',
  },
  {
    title: 'Student Network',
    icon: Users,
    bg: 'bg-[#FACC15]',
    textDark: true,
    to: '/profile',
  },
  {
    title: 'Alumni Network',
    icon: Award,
    bg: 'bg-[#F87171]',
    to: '/profile',
  },
];

const slideAnims = [coursesOrbitAnim, studentBadgeAnim, portalHeroAnim];

export default function Home() {
  const { studentName, photo, uploadPhoto, initials } = useProfile();
  const [search, setSearch] = useState('');
  const [dbConnected, setDbConnected] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    api
      .health()
      .then((res) => setDbConnected(Boolean(res.connected)))
      .catch(() => setDbConnected(false));
  }, []);

  const filteredLauncher = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return launcherItems;
    return launcherItems.filter((item) => item.title.toLowerCase().includes(q));
  }, [search]);

  return (
    <div className="min-h-screen bg-transparent pb-24 pt-6 text-zinc-900 transition-colors duration-300 dark:text-zinc-100 md:pb-14">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search marks, attendance, subjects..."
            className="w-full rounded-2xl border border-zinc-200 bg-white py-3 pl-11 pr-4 text-sm text-zinc-800 shadow-sm outline-none placeholder:text-zinc-400 transition focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-800 dark:bg-[#2A2A2A] dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
        </div>

        {/* Main 2-Column Layout mirroring the two phone panels on desktop */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT PANEL: Profile Greeting + 3x3 Circular Icon Grid */}
          <Tilt3D
            maxTilt={5}
            className="lg:col-span-6 space-y-6 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_20px_50px_rgba(79,70,229,0.10)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#222228]/80 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Greeting + Photo Upload Avatar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload profile photo"
                    className="group relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#FDE047] via-[#F59E0B] to-[#EC4899] text-lg font-extrabold text-white shadow-md ring-2 ring-zinc-100 transition hover:scale-105 dark:ring-zinc-700"
                  >
                    {photo ? (
                      <img src={photo} alt={studentName} className="h-full w-full object-cover" />
                    ) : (
                      initials
                    )}
                    <span className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition group-hover:opacity-100">
                      <Camera className="h-5 w-5 text-white" />
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Upload photo"
                    className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#A855F7] text-white shadow ring-2 ring-white transition hover:scale-110 dark:ring-[#242424]"
                  >
                    <Camera className="h-3 w-3" />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadPhoto(file);
                      e.target.value = '';
                    }}
                  />
                </div>

                <div className="min-w-0">
                  <h1 className="truncate text-xl font-extrabold tracking-tight text-zinc-900 sm:text-2xl dark:text-white">
                    Hi {studentName}!
                  </h1>
                  <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
                    <Link
                      to="/profile"
                      className="text-xs font-semibold text-[#A855F7] hover:underline dark:text-[#C084FC]"
                    >
                      See Profile
                    </Link>
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          dbConnected ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
                        }`}
                      />
                      {dbConnected ? 'Atlas Live' : 'Preview'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden sm:block shrink-0">
                <LottiePlayer animationData={portalHeroAnim} className="h-16 w-16" />
              </div>
            </div>

            {/* 3x3 Circular Icon Grid matching screenshot */}
            <div className="grid grid-cols-3 gap-x-4 gap-y-6 pt-2">
              {filteredLauncher.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    to={item.to}
                    style={{ animationDelay: `${idx * 35}ms` }}
                    className="group animate-rise flex flex-col items-center gap-2 text-center"
                  >
                    <Tilt3D maxTilt={16} scale={1.08} className="rounded-full">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/90 shadow-[0_10px_24px_rgba(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 group-hover:border-[#A855F7]/60 group-hover:shadow-[0_12px_28px_rgba(168,85,247,0.28)] dark:border-zinc-700/80 dark:bg-[#2F2F38]/95 dark:shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
                        <Icon className={`h-6 w-6 ${item.color} transition-transform duration-300 group-hover:scale-110`} />
                      </div>
                    </Tilt3D>
                    <span className="text-xs font-semibold text-zinc-700 group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-white">
                      {item.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </Tilt3D>

          {/* RIGHT PANEL: Reminders + What's new! */}
          <Tilt3D
            maxTilt={5}
            className="lg:col-span-6 space-y-6 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[0_20px_50px_rgba(79,70,229,0.10)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#222228]/80 dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          >
            {/* Reminders */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  Reminders
                </h2>
                <Link
                  to="/courses"
                  className="text-xs font-semibold text-[#A855F7] hover:underline dark:text-[#C084FC]"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-2.5">
                {reminders.map((rem) => (
                  <Link
                    key={rem.title}
                    to={rem.to}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50 px-4 py-3.5 transition hover:border-[#A855F7]/50 hover:bg-zinc-100/80 dark:border-zinc-800 dark:bg-[#2E2E2E] dark:hover:bg-[#353535]"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {rem.title}
                      </div>
                      <div className="mt-0.5 text-xs font-semibold text-rose-500 dark:text-rose-400">
                        {rem.due}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-700 dark:group-hover:text-white" />
                  </Link>
                ))}
              </div>
            </div>

            {/* What's new! */}
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#A855F7] dark:text-[#C084FC]" />
                <h2 className="text-base font-extrabold tracking-tight text-zinc-900 dark:text-white">
                  What&apos;s new!
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {whatsNewCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <Link
                      key={card.title}
                      to={card.to}
                      style={{ animationDelay: `${idx * 45}ms` }}
                      className="group animate-rise flex flex-col items-center gap-2"
                    >
                      <Tilt3D maxTilt={14} scale={1.06} className="w-full rounded-2xl">
                        <div
                          className={`card-shine flex aspect-square w-full flex-col items-center justify-center rounded-2xl ${card.bg} p-3 shadow-lg transition-all duration-300 group-hover:shadow-xl`}
                        >
                          <Icon
                            className={`h-7 w-7 ${
                              card.textDark ? 'text-zinc-900' : 'text-zinc-900/90'
                            } transition-transform group-hover:scale-110`}
                          />
                          <div className="mt-2.5 flex w-4/5 flex-col gap-1">
                            <span className="h-1.5 w-full rounded-full bg-black/25" />
                            <span className="h-1.5 w-3/4 rounded-full bg-black/15" />
                          </div>
                        </div>
                      </Tilt3D>
                      <span className="text-center text-[11px] font-semibold leading-tight text-zinc-600 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-white">
                        {card.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </Tilt3D>
        </div>

        {/* Highlights Slider with Lottie */}
        <div>
          <div className="mb-3 flex items-center gap-2">
            <LottiePlayer animationData={sparklePulseAnim} className="h-8 w-8" />
            <h2 className="text-lg font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Portal Highlights
            </h2>
          </div>

          <Slider
            items={PORTAL_SLIDES}
            autoPlay
            interval={5000}
            renderItem={(slide, idx) => (
              <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-[#27272A] via-[#3B2654] to-[#1E1E2E] p-7 text-white shadow-lg sm:p-10 dark:border-zinc-800">
                <div className="grid items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-8 space-y-3">
                    <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide ring-1 ring-white/20 backdrop-blur-sm">
                      {slide.badge}
                    </span>
                    <h3 className="text-2xl font-extrabold sm:text-3xl">{slide.title}</h3>
                    <p className="text-sm leading-relaxed text-zinc-200">{slide.subtitle}</p>
                    <Link
                      to={slide.ctaLink}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:opacity-95"
                    >
                      {slide.ctaText}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <div className="hidden md:flex md:col-span-4 justify-center">
                    <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-md">
                      <LottiePlayer animationData={slideAnims[idx % slideAnims.length]} className="h-32 w-32" />
                    </div>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </div>
  );
}
