import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check if theme was saved previously
    const saved = localStorage.getItem('farhanzone_theme');
    if (saved) {
      return saved === 'dark';
    }
    // Default to dark mode for luxury vibe
    return true;
  });

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem('farhanzone_theme', next ? 'dark' : 'light');
      return next;
    });
  };

  // Dynamically update document background to keep transition seamless
  useEffect(() => {
    if (isDarkMode) {
      document.body.style.backgroundColor = '#0b0f19';
      document.body.style.color = '#f3f4f6';
      document.documentElement.classList.add('dark');
    } else {
      document.body.style.backgroundColor = '#f8fafc';
      document.body.style.color = '#0f172a';
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div
      className={`min-h-screen transition-colors duration-355 ${
        isDarkMode
          ? 'bg-slate-950 text-slate-100 dark'
          : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Dynamic Sticky Header Navigation */}
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      {/* Pages and Subsections */}
      <main>
        {/* Home Page / Hero */}
        <Hero isDarkMode={isDarkMode} />

        {/* About Me Details */}
        <About isDarkMode={isDarkMode} />

        {/* Core Digital Services */}
        <Services isDarkMode={isDarkMode} />

        {/* Dynamic filterable Portfolio */}
        <Portfolio isDarkMode={isDarkMode} />

        {/* High-converting Leads Contact channels & map */}
        <Contact isDarkMode={isDarkMode} />
      </main>

      {/* Brand Footer */}
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
}
