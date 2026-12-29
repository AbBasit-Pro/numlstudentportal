import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Clock,
  PlusCircle,
  Search,
  Trash2,
  Database,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { api } from '../services/api';
import { FALLBACK_COURSES } from '../data/mockData';
import Slider from './Slider';
import LottiePlayer from './LottiePlayer';
import coursesOrbitAnim from '../assets/lottie/coursesOrbit.json';

const initialForm = {
  courseName: '',
  courseCode: '',
  creditHours: 3,
};

export default function Courses() {
  const [courses, setCourses] = useState(FALLBACK_COURSES);
  const [dbConnected, setDbConnected] = useState(false);
  const [query, setQuery] = useState('');
  const [creditFilter, setCreditFilter] = useState('all');
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const res = await api.getCourses();
        setDbConnected(true);
        setCourses(res.data?.length ? res.data : FALLBACK_COURSES);
      } catch {
        setDbConnected(false);
        setCourses(FALLBACK_COURSES);
      }
    };
    loadCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesQuery =
        course.courseName.toLowerCase().includes(query.toLowerCase()) ||
        course.courseCode.toLowerCase().includes(query.toLowerCase());
      const matchesCredit =
        creditFilter === 'all' || Number(course.creditHours) === Number(creditFilter);
      return matchesQuery && matchesCredit;
    });
  }, [courses, query, creditFilter]);

  const totalCredits = useMemo(
    () => courses.reduce((sum, c) => sum + Number(c.creditHours || 0), 0),
    [courses]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    if (!form.courseName.trim() || !form.courseCode.trim()) {
      setFeedback({ type: 'error', message: 'Course name and course code are required.' });
      return;
    }

    setSubmitting(true);
    const payload = {
      courseName: form.courseName.trim(),
      courseCode: form.courseCode.trim().toUpperCase(),
      creditHours: Number(form.creditHours),
    };

    if (dbConnected) {
      try {
        const res = await api.createCourse(payload);
        setCourses((prev) => [res.data, ...prev]);
        setForm(initialForm);
        setFeedback({ type: 'success', message: 'Course saved to MongoDB Atlas successfully!' });
      } catch (err) {
        setFeedback({ type: 'error', message: err.message });
      } finally {
        setSubmitting(false);
      }
    } else {
      setCourses((prev) => [{ _id: `local-${Date.now()}`, ...payload }, ...prev]);
      setForm(initialForm);
      setSubmitting(false);
      setFeedback({
        type: 'success',
        message: 'Added to preview mode. Connect MongoDB Atlas in backend/.env to persist.',
      });
    }
  };

  const handleDelete = async (id) => {
    if (dbConnected && !String(id).startsWith('course-') && !String(id).startsWith('local-')) {
      try {
        await api.deleteCourse(id);
        setCourses((prev) => prev.filter((c) => c._id !== id));
      } catch (err) {
        setFeedback({ type: 'error', message: err.message });
      }
    } else {
      setCourses((prev) => prev.filter((c) => c._id !== id));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 animate-fade-in">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Courses
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Explore enrolled BSSE courses powered by the{' '}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">
              Models/Courses.js
            </code>{' '}
            schema ({totalCredits} total credit hours).
          </p>
        </div>

        <div
          className={`inline-flex items-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
            dbConnected
              ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800/60 dark:bg-amber-950/50 dark:text-amber-300'
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          {dbConnected ? 'MongoDB Atlas Connected' : 'Demo Preview Mode'}
        </div>
      </div>

      {/* Featured Course Slider */}
      <div className="mb-10">
        <Slider
          items={courses.slice(0, 5)}
          autoPlay
          interval={6000}
          renderItem={(course) => (
            <div className="grid items-center gap-6 rounded-3xl bg-gradient-to-br from-[#5B3FD9] via-[#5145E5] to-[#2563EB] p-8 text-white shadow-md sm:p-10 md:grid-cols-12">
              <div className="md:col-span-8 space-y-3">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wider">
                  {course.courseCode}
                </span>
                <h2 className="text-2xl font-bold sm:text-3xl">{course.courseName}</h2>
                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <Clock className="h-4 w-4 text-emerald-400" />
                  <span>{course.creditHours} Credit Hour{course.creditHours > 1 ? 's' : ''}</span>
                </div>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <LottiePlayer animationData={coursesOrbitAnim} className="h-40 w-40" />
              </div>
            </div>
          )}
        />
      </div>

      {/* Main Content */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Course Grid + Filters */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by course name or code..."
                className="w-full rounded-xl border border-zinc-300 bg-white pl-10 pr-4 py-2.5 text-sm text-zinc-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
              />
            </div>

            <select
              value={creditFilter}
              onChange={(e) => setCreditFilter(e.target.value)}
              className="rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 outline-none focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white"
            >
              <option value="all">All Credits</option>
              <option value="1">1 Credit Hour</option>
              <option value="2">2 Credit Hours</option>
              <option value="3">3 Credit Hours</option>
              <option value="4">4 Credit Hours</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {filteredCourses.map((course) => (
              <div
                key={course._id}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-lg bg-[#F3F0FF] px-2.5 py-1 text-xs font-bold tracking-wide text-[#5B3FD9] dark:bg-violet-950/60 dark:text-violet-300">
                      {course.courseCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(course._id)}
                      aria-label={`Delete ${course.courseName}`}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    {course.courseName}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5" />
                    BSSE Core
                  </span>
                  <span className="flex items-center gap-1 text-zinc-900 font-semibold dark:text-zinc-200">
                    <Clock className="h-3.5 w-3.5" />
                    {course.creditHours} Cr. Hr.
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              No courses match your search filter.
            </div>
          )}
        </div>

        {/* Add Course Form */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
            <div className="mb-5 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5B3FD9] text-white">
                <PlusCircle className="h-4 w-4" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Add Course</h3>
            </div>

            {feedback.message && (
              <div
                className={`mb-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  feedback.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/60 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-red-200 bg-red-50 text-red-700 dark:border-red-800/60 dark:bg-red-950/50 dark:text-red-300'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                {feedback.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Course Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.courseName}
                  onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                  placeholder="e.g. Web Engineering II"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Course Code (Unique) *
                </label>
                <input
                  type="text"
                  required
                  value={form.courseCode}
                  onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                  placeholder="e.g. SEWE-467"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm uppercase text-zinc-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                  Credit Hours *
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  required
                  value={form.creditHours}
                  onChange={(e) => setForm({ ...form, creditHours: e.target.value })}
                  className="w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-gradient-to-r from-[#5B3FD9] to-[#3B82F6] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
              >
                {submitting ? 'Adding...' : 'Add Course'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
