export const FALLBACK_STUDENTS = [
  {
    _id: 'demo-1',
    name: 'Ahmed Raza Khan',
    email: 'ahmed.raza@numl.edu.pk',
    department: 'Software Engineering',
    registrationNo: 'NUML-F23-SE-014',
    date: '2026-09-12T09:00:00.000Z',
  },
  {
    _id: 'demo-2',
    name: 'Ayesha Siddiqui',
    email: 'ayesha.siddiqui@numl.edu.pk',
    department: 'Software Engineering',
    registrationNo: 'NUML-F23-SE-021',
    date: '2026-09-14T10:30:00.000Z',
  },
  {
    _id: 'demo-3',
    name: 'Hamza Tariq',
    email: 'hamza.tariq@numl.edu.pk',
    department: 'Computer Science',
    registrationNo: 'NUML-F23-CS-009',
    date: '2026-09-18T11:15:00.000Z',
  },
  {
    _id: 'demo-4',
    name: 'Zainab Fatima',
    email: 'zainab.fatima@numl.edu.pk',
    department: 'Artificial Intelligence',
    registrationNo: 'NUML-F23-AI-005',
    date: '2026-09-20T08:45:00.000Z',
  },
];

export const FALLBACK_COURSES = [
  {
    _id: 'course-1',
    courseName: 'Web Engineering II',
    courseCode: 'SEWE-467',
    creditHours: 3,
  },
  {
    _id: 'course-2',
    courseName: 'Software Architecture & Design',
    courseCode: 'SE-412',
    creditHours: 3,
  },
  {
    _id: 'course-3',
    courseName: 'Database Systems Lab',
    courseCode: 'CS-321L',
    creditHours: 1,
  },
  {
    _id: 'course-4',
    courseName: 'Cloud Native Computing',
    courseCode: 'SE-445',
    creditHours: 3,
  },
  {
    _id: 'course-5',
    courseName: 'Machine Learning Fundamentals',
    courseCode: 'AI-310',
    creditHours: 4,
  },
  {
    _id: 'course-6',
    courseName: 'Software Quality Engineering',
    courseCode: 'SE-428',
    creditHours: 3,
  },
];

export const PORTAL_SLIDES = [
  {
    id: 1,
    badge: 'Fall 2026 • Final Term',
    title: 'Single-Page Navigation with React Router',
    subtitle:
      'Switch seamlessly between Home, Student Profile, and Courses with zero full-page reloads using BrowserRouter, Routes, Route, and Link.',
    accent: 'from-blue-600 to-indigo-600',
    ctaText: 'Explore Courses',
    ctaLink: '/courses',
  },
  {
    id: 2,
    badge: 'MERN Backend • Mongoose',
    title: 'Structured MongoDB Atlas Schemas',
    subtitle:
      'Student and Course collections enforce required fields, unique email and registration numbers, credit-hour validation, and automatic timestamps.',
    accent: 'from-zinc-900 to-blue-900',
    ctaText: 'View Profiles',
    ctaLink: '/profile',
  },
  {
    id: 3,
    badge: 'NUML Rawalpindi • BSSE',
    title: 'Department of Software Engineering',
    subtitle:
      'Course SEWE-467-L Web Engineering II — Modern dark & white interface featuring interactive sliders and smooth Lottie motion graphics.',
    accent: 'from-sky-600 to-blue-700',
    ctaText: 'Open Student Profile',
    ctaLink: '/profile',
  },
];
