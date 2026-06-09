import React from 'react';
import { Sparkles, Code, ArrowRight, CornerDownRight, Play, Award, Heart } from 'lucide-react';
import { motion } from 'motion/react';

// Path of the generated avatar
import avatarImg from '../assets/images/farhan_avatar_1780944097668.png';

interface HeroProps {
  isDarkMode: boolean;
}

export default function Hero({ isDarkMode }: HeroProps) {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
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

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35vw] h-[35vw] rounded-full bg-amber-500/10 blur-[100px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div
        className={`absolute inset-0 z-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none ${
          isDarkMode ? 'opacity-30' : 'opacity-60'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 flex flex-col items-start text-left">
            {/* Status Batch */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-semibold ${
                isDarkMode
                  ? 'bg-sky-500/5 border-sky-500/15 text-sky-400'
                  : 'bg-sky-50 border-sky-100 text-sky-600'
              }`}
            >
              <Sparkles size={14} className="animate-pulse" />
              <span>Available for Freelance & Contract Projects</span>
            </motion.div>

            {/* Custom Heading */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] ${
                  isDarkMode ? 'text-white' : 'text-slate-950'
                }`}
              >
                Welcome to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-500 to-amber-500">
                  FarhanZone
                </span>
              </motion.h1>

              {/* Subheading Prompt Info */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className={`font-display font-medium text-xl sm:text-2xl tracking-wide flex flex-wrap items-center gap-2 ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <span className="text-sky-500">{"//"}</span>{' '}
                <span>Web Designer, Digital Creator & Freelancer</span>
              </motion.h2>
            </div>

            {/* Descriptive Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={`text-base sm:text-lg max-w-xl leading-relaxed ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Crafting premium and highly-responsive website designs, luxury e-commerce layouts, conversion-focused landing pages, and search-optimized digital marketing channels that turn visitors into loyal clients. Let's translate your vision into a stunning digital authority.
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 w-full sm:w-auto"
            >
              <button
                id="hero-cta-portfolio"
                onClick={() => handleScrollTo('#portfolio')}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-sky-500 text-white font-bold text-sm tracking-wide hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/35 hover:-translate-y-0.5 group w-full sm:w-auto"
              >
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-cta-contact"
                onClick={() => handleScrollTo('#contact')}
                className={`flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm tracking-wide border transition-all hover:-translate-y-0.5 w-full sm:w-auto ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-white hover:bg-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                }`}
              >
                Contact Me
                <CornerDownRight size={16} />
              </button>
            </motion.div>

            {/* Quick trust metrics */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-6 grid grid-cols-3 gap-6 border-t border-dashed w-full max-w-md mt-6 border-slate-700/50"
            >
              <div>
                <p className="font-display font-bold text-3xl text-sky-400">98%</p>
                <p className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Success Rate</p>
              </div>
              <div>
                <p className="font-display font-bold text-3xl text-amber-500">120+</p>
                <p className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Projects Finished</p>
              </div>
              <div>
                <p className="font-display font-bold text-3xl text-emerald-400">5★</p>
                <p className={`text-xs ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Client Reviews</p>
              </div>
            </motion.div>
          </div>

          {/* Interactive Profile Area */}
          <div className="lg:col-span-5 h-full flex items-center justify-center relative">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[340px] aspect-square sm:max-w-[400px]"
            >
              {/* Outer rotating decorative borders */}
              <div className="absolute inset-[-12px] rounded-3xl border-2 border-dashed border-sky-500/20 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-[-24px] rounded-full border border-dashed border-amber-500/10 animate-[spin_70s_linear_infinite]" />

              {/* Floating tech badge 1 */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className={`absolute -top-4 -left-4 z-30 flex items-center gap-3 px-4 py-2.5 rounded-2xl shadow-xl border ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
                    : 'bg-white/95 border-slate-200 text-slate-800'
                }`}
              >
                <span className="p-1.5 bg-gradient-to-br from-sky-400 to-sky-600 text-white rounded-lg">
                  <Code size={16} />
                </span>
                <div className="text-left">
                  <p className="font-sans font-bold text-xs">Modern Stack</p>
                  <p className="font-sans text-[10px] text-slate-400">React + Tailwind</p>
                </div>
              </motion.div>

              {/* Floating trust badge 2 */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                className={`absolute -bottom-4 -right-4 z-30 flex items-center gap-3 px-4 py-2.5 rounded-2xl shadow-xl border ${
                  isDarkMode
                    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
                    : 'bg-white/95 border-slate-200 text-slate-800'
                }`}
              >
                <span className="p-1.5 bg-gradient-to-br from-amber-400 to-amber-600 text-white rounded-lg animate-pulse">
                  <Award size={16} />
                </span>
                <div className="text-left">
                  <p className="font-sans font-bold text-xs">Top Rated Plus</p>
                  <p className="font-sans text-[10px] text-slate-500">Elite Freelancer</p>
                </div>
              </motion.div>

              {/* Profile image container element */}
              <div
                className={`h-full w-full rounded-3xl overflow-hidden border-2 shadow-2xl relative group ${
                  isDarkMode
                    ? 'border-slate-800 shadow-sky-500/10'
                    : 'border-slate-200 shadow-slate-300/50'
                }`}
              >
                <img
                  src={avatarImg}
                  alt="FarhanZone Professional Portrait"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Ambient glass slider on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

                {/* Text prompt highlight badge on card bottom */}
                <div className="absolute bottom-4 left-4 right-4 text-left p-3 rounded-xl bg-slate-950/40 backdrop-blur-md border border-white/5 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-sky-400 font-semibold font-mono">Creative Director</p>
                    <p className="text-sm font-bold text-white">Farhan K.</p>
                  </div>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-sky-500 rounded-full animate-ping" />
                    <span className="text-[10px] text-emerald-400 font-medium">Verified Active</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
