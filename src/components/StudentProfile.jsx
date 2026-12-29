import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Building2,
  Hash,
  Calendar,
  UserPlus,
  Trash2,
  Database,
  CheckCircle2,
  AlertCircle,
  Camera,
  Upload,
} from 'lucide-react';
import { api } from '../services/api';
import { FALLBACK_STUDENTS } from '../data/mockData';
import { useProfile } from '../context/ProfileContext';
import Slider from './Slider';
import LottiePlayer from './LottiePlayer';
import studentBadgeAnim from '../assets/lottie/studentBadge.json';

const initialForm = {
  name: '',
  email: '',
  department: 'Software Engineering',
  registrationNo: '',
};

export default function StudentProfile() {
  const { studentName, setStudentName, photo, uploadPhoto, removePhoto, initials } = useProfile();
  const fileInputRef = useRef(null);

  const [students, setStudents] = useState(FALLBACK_STUDENTS);
  const [dbConnected, setDbConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const loadStudents = async () => {
    setLoading(true);
    try {
      const res = await api.getStudents();
      setDbConnected(true);
      setStudents(res.data?.length ? res.data : FALLBACK_STUDENTS);
    } catch {
      setDbConnected(false);
      setStudents(FALLBACK_STUDENTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });

    if (!form.name.trim() || !form.email.trim()) {
      setFeedback({ type: 'error', message: 'Name and email are required fields.' });
      return;
    }

    setSubmitting(true);
    if (dbConnected) {
      try {
        const res = await api.createStudent(form);
        setStudents((prev) => [res.data, ...prev]);
        setForm(initialForm);
        setFeedback({ type: 'success', message: 'Student saved to MongoDB Atlas successfully!' });
      } catch (err) {
        setFeedback({ type: 'error', message: err.message });
      } finally {
        setSubmitting(false);
      }
    } else {
      const demoStudent = {
        _id: `local-${Date.now()}`,
        ...form,
        date: new Date().toISOString(),
      };
      setStudents((prev) => [demoStudent, ...prev]);
      setForm(initialForm);
      setSubmitting(false);
      setFeedback({
        type: 'success',
        message: 'Added to preview mode. Connect MongoDB Atlas in backend/.env to persist.',
      });
    }
  };

  const handleDelete = async (id) => {
    if (dbConnected && !String(id).startsWith('demo-') && !String(id).startsWith('local-')) {
      try {
        await api.deleteStudent(id);
        setStudents((prev) => prev.filter((s) => s._id !== id));
        setFeedback({ type: 'success', message: 'Student record deleted from MongoDB Atlas.' });
      } catch (err) {
        setFeedback({ type: 'error', message: err.message });
      }
    } else {
      setStudents((prev) => prev.filter((s) => s._id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-transparent pb-24 pt-8 md:pb-14">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
              Student Profile
            </h1>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Upload your profile photo and manage student records using{' '}
              <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 text-xs dark:bg-zinc-800">
                Models/Students.js
              </code>
              .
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

        {/* My Profile Card with Photo Upload */}
        <div className="grid items-center gap-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-12 dark:border-zinc-800 dark:bg-[#242424]">
          <div className="md:col-span-3 flex flex-col items-center">
            <div className="relative">
              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#FDE047] via-[#F59E0B] to-[#EC4899] text-3xl font-extrabold text-white shadow-lg ring-4 ring-zinc-100 dark:ring-zinc-700">
                {photo ? (
                  <img src={photo} alt={studentName} className="h-full w-full object-cover" />
                ) : (
                  initials
                )}
              </div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#C026D3] to-[#7C3AED] text-white shadow-md ring-2 ring-white transition hover:scale-110 dark:ring-[#242424]"
              >
                <Camera className="h-4 w-4" />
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
          </div>

          <div className="md:col-span-9 space-y-4">
            <div>
              <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold text-[#7C3AED] dark:bg-purple-950/60 dark:text-purple-300">
                BSSE • Software Engineering
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-zinc-900 dark:text-white">
                {studentName}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Your photo and display name update instantly across the Home screen and navigation bar.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Display Name"
                className="rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-sm font-semibold text-zinc-900 outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-700 dark:bg-[#2F2F2F] dark:text-white"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:opacity-95"
              >
                <Upload className="h-4 w-4" />
                {photo ? 'Change Photo' : 'Upload Photo'}
              </button>
              {photo && (
                <button
                  type="button"
                  onClick={removePhoto}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-red-800 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Students Slider */}
        <div>
          <Slider
            items={students}
            renderItem={(student) => (
              <div className="grid items-center gap-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-12 dark:border-zinc-800 dark:bg-[#242424]">
                <div className="md:col-span-4 flex flex-col items-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-[#2F2F2F]">
                    <LottiePlayer animationData={studentBadgeAnim} className="h-36 w-36" />
                  </div>
                  <span className="mt-3 rounded-full bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-3 py-1 text-xs font-semibold text-white">
                    Active Student
                  </span>
                </div>

                <div className="md:col-span-8 space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl dark:text-white">
                      {student.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {student.department || 'Software Engineering'}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-[#2E2E2E]">
                      <Mail className="h-4 w-4 text-[#A855F7] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium uppercase text-zinc-500">Email</div>
                        <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {student.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-[#2E2E2E]">
                      <Hash className="h-4 w-4 text-[#A855F7] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium uppercase text-zinc-500">
                          Registration No
                        </div>
                        <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {student.registrationNo || 'Not assigned'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-[#2E2E2E]">
                      <Building2 className="h-4 w-4 text-[#A855F7] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium uppercase text-zinc-500">
                          Department
                        </div>
                        <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {student.department || 'Software Engineering'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-[#2E2E2E]">
                      <Calendar className="h-4 w-4 text-[#A855F7] shrink-0" />
                      <div className="min-w-0">
                        <div className="text-[11px] font-medium uppercase text-zinc-500">
                          Enrolled Date
                        </div>
                        <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {student.date ? new Date(student.date).toLocaleDateString() : 'Today'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          />
        </div>

        {/* Add Student Form + Directory */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#242424]">
              <div className="mb-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#C026D3] to-[#7C3AED] text-white">
                  <UserPlus className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Add Student Record
                </h3>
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
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Abdul Basit"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-700 dark:bg-[#2E2E2E] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Email (Unique) *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="abdul.basit@numl.edu.pk"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-700 dark:bg-[#2E2E2E] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Department
                  </label>
                  <input
                    type="text"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    placeholder="Software Engineering"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-700 dark:bg-[#2E2E2E] dark:text-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    Registration No (Unique)
                  </label>
                  <input
                    type="text"
                    value={form.registrationNo}
                    onChange={(e) => setForm({ ...form, registrationNo: e.target.value })}
                    placeholder="NUML-F23-SE-099"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2.5 text-sm text-zinc-900 outline-none focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/20 dark:border-zinc-700 dark:bg-[#2E2E2E] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-xl bg-gradient-to-r from-[#C026D3] to-[#7C3AED] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:opacity-95 disabled:opacity-60"
                >
                  {submitting ? 'Saving...' : 'Save Student'}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#242424]">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  Student Directory
                </h3>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {loading ? 'Loading...' : `${students.length} records`}
                </span>
              </div>

              <div className="space-y-3">
                {students.map((student) => (
                  <div
                    key={student._id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 transition hover:border-[#A855F7]/50 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-[#2E2E2E]"
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-zinc-900 dark:text-white">
                        {student.name}
                      </div>
                      <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                        {student.email} • {student.registrationNo || 'No Reg No'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-center">
                      <span className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-[#242424] dark:text-zinc-300">
                        {student.department || 'SE'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(student._id)}
                        aria-label={`Delete ${student.name}`}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-zinc-700 dark:hover:border-red-800/60 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
