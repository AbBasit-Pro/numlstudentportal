import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import StudentProfile from './components/StudentProfile';
import Courses from './components/Courses';
import Ambient4D from './components/Ambient4D';

export default function App() {
  return (
    <BrowserRouter>
      <div className="relative flex min-h-screen flex-col text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
        <Ambient4D />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/courses" element={<Courses />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
