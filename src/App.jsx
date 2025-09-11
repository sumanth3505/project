import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './routes/Landing';
import Quiz from './routes/Quiz';
import Results from './routes/Results';
import Colleges from './routes/Colleges';
import CollegeDetails from './routes/CollegeDetails';
import CareerMap from './routes/CareerMap';
import Timeline from './routes/Timeline';
import StudyHub from './routes/StudyHub';
import Dashboard from './routes/Dashboard';

function App() {
  useEffect(() => {
    // Initialize dark mode from localStorage
    const isDark = localStorage.getItem('darkMode') === 'true';
    if (isDark) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/colleges/:id" element={<CollegeDetails />} />
          <Route path="/career-map" element={<CareerMap />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/study-hub" element={<StudyHub />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;