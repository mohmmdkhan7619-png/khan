import React from 'react';
import { Instagram, Linkedin, Github, Twitter, Heart, ArrowUp, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const socialLinks = [
    { name: 'Instagram', icon: <Instagram size={18} />, href: 'https://instagram.com/farhanzone' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/farhanzone' },
    { name: 'GitHub', icon: <Github size={18} />, href: 'https://github.com/farhanzone' },
    { name: 'Twitter', icon: <Twitter size={18} />, href: 'https://twitter.com/farhanzone' },
  ];

  const quickLinks = [
    { name: 'Welcome Hero', href: '#home' },
    { name: 'Professional Journey', href: '#about' },
    { name: 'Our Services', href: '#services' },
    { name: 'Creative Portfolio', href: '#portfolio' },
    { name: 'Get In Touch', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      id="main-footer"
      className={`relative pt-16 pb-8 border-t transition-all duration-300 ${
        isDarkMode
          ? 'bg-slate-950 border-slate-900 text-slate-400'
          : 'bg-white border-slate-200 text-slate-600'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-12">
          {/* Brand block (col-span-4) */}
          <div className="md:col-span-5 space-y-6 text-left">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2 group font-display font-bold text-2xl tracking-tight"
            >
              <span className="text-sky-500 bg-sky-500/10 px-3 py-1 rounded-xl border border-sky-500/20 group-hover:bg-sky-500/25 transition-all">
                F
              </span>
              <span className={isDarkMode ? 'text-white' : 'text-slate-950'}>
                Farhan<span className="text-sky-500">Zone</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              Premium digital design & front-end Webflow, React engineering. Synthesizing gorgeous layouts, SEO high-conversion funnels, and luxury brand assets for worldwide business leaders.
            </p>
            {/* Social Icons list */}
            <div className="flex gap-3">
              {socialLinks.map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-xl border transition-all ${
                    isDarkMode
                      ? 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-300 hover:text-sky-400 hover:border-sky-500/20'
                      : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-sky-500 hover:border-sky-500/30'
                  }`}
                  aria-label={item.name}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links block (col-span-3) */}
          <div className="md:col-span-3 text-left space-y-4">
            <h4 className={`font-display font-bold text-sm tracking-widest uppercase ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
              QUICK SECTIONS
            </h4>
            <div className="grid grid-cols-1 gap-2.5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm hover:text-sky-500 transition-colors ${
                    isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details summary (col-span-4) */}
          <div className="md:col-span-4 text-left space-y-4">
            <h4 className={`font-display font-bold text-sm tracking-widest uppercase ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
              LATEST UPDATE
            </h4>
            <p className="text-sm leading-relaxed max-w-sm">
              Specialized web audits and conversions optimized for mid-year launches. Need a rapid response custom build or brand migration? Get in touch immediately.
            </p>
            <div className={`p-4 rounded-xl border flex items-center justify-between gap-1.5 ${
              isDarkMode ? 'bg-slate-900/40 border-slate-900/80 hover:border-sky-500/10' : 'bg-slate-50 border-slate-150 hover:border-sky-500/20'
            } transition-all`}>
              <div className="text-left">
                <p className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-500">Service Hours</p>
                <p className={`text-xs font-bold leading-normal ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>Mon - Sat, 08:00 - 18:00 (UTC)</p>
              </div>
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
            </div>
          </div>
        </div>

        {/* Real Bottom portion */}
        <div className="pt-8 mt-8 border-t border-dashed border-slate-800/10 dark:border-slate-800/50 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-medium">
          {/* Copyright description */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span>© 2026 FarhanZone. All Rights Reserved.</span>
            <span className="text-slate-700 dark:text-slate-800">|</span>
            <span className="flex items-center gap-1">
              Crafted with <Heart size={10} className="fill-rose-500 text-rose-500" /> globally
            </span>
          </div>

          {/* Quick legal anchors & scroll up */}
          <div className="flex items-center gap-6">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert('FarhanZone Privacy protocols protect all input lead datasets. GDPR compliant.'); }}
              className="hover:text-sky-500 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); alert('FarhanZone Standard Service Agreements govern project deadlines and revision thresholds.'); }}
              className="hover:text-sky-500 transition-colors"
            >
              Terms of Service
            </a>

            {/* Scroll to Top */}
            <button
              onClick={handleScrollToTop}
              className={`p-2.5 rounded-lg border transition-all ${
                isDarkMode
                  ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-950'
              }`}
              title="Scroll to Top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
