import React, { useState } from 'react';
import { Calendar, Briefcase, GraduationCap, ChevronRight, Download, Award, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { TimelineEvent } from '../types';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  const [activeTab, setActiveTab] = useState<'journey' | 'skills' | 'achievements'>('journey');

  const skills = [
    { name: 'Website Design & Webflow / Figma UX', level: 95, color: 'bg-sky-500 shadow-sky-500/30' },
    { name: 'E-commerce (Shopify, WooCommerce & Custom React)', level: 88, color: 'bg-sky-500 shadow-sky-500/30' },
    { name: 'Front-End Development (React, Vite, Tailwind CSS)', level: 90, color: 'bg-amber-500 shadow-amber-500/30' },
    { name: 'Search Engine Optimization (SEO)', level: 92, color: 'bg-sky-400 shadow-sky-400/30' },
    { name: 'Social Media Strategy & Marketing', level: 85, color: 'bg-amber-400 shadow-amber-400/30' },
    { name: 'Graphic Design & Vector Branding', level: 88, color: 'bg-emerald-500 shadow-emerald-500/30' },
  ];

  const timeline: TimelineEvent[] = [
    {
      year: '2023 - Present',
      title: 'Founder & Lead Creator',
      description: 'Established FarhanZone brand. Managed 120+ successful worldwide client projects focusing on elite high-speed webs, bespoke shops, digital brand strategy, and continuous SEO rankings.',
      badge: 'FarhanZone Studio',
    },
    {
      year: '2021 - 2023',
      title: 'Senior UX Architect & Web Designer',
      description: 'Architected high-fidelity mockups, customer experience layouts, and custom conversions for dynamic digital agencies. Amplified web conversions by an average of 42%.',
      badge: 'VividMedia agency',
    },
    {
      year: '2019 - 2021',
      title: 'SEO & Front-End Developer Specialist',
      description: 'Programmed SEO optimized responsive markup, modern component catalogs, and boosted search rankings from page 5 to absolute top slots on Google for core local services.',
      badge: 'Sentry Tech Labs',
    },
    {
      year: '2017 - 2019',
      title: 'Graphic Creator & Junior Web Publisher',
      description: 'Crafted stunning logo identities, vector marketing visuals, and pixel-perfect custom HTML newsletters/sales landing pages for corporate clients.',
      badge: 'Freelance & Startups',
    },
  ];

  const accomplishments = [
    {
      metric: '5+ Years',
      text: 'Industry Experience',
      desc: 'Refining design languages, performance setups, and user behavior conversions.',
    },
    {
      metric: '120+',
      text: 'Global Projects Delivered',
      desc: 'Covering premium software sites, beautiful Shopify collections, and regional marketing.',
    },
    {
      metric: '100%',
      text: 'On-Time Satisfaction',
      desc: 'Maintaining high fidelity, rapid response time, and comprehensive pixel precision.',
    },
    {
      metric: '94%',
      text: 'Client Value Retention',
      desc: 'Continuing repeat business, recurring marketing optimization, and SEO maintenance programs.',
    },
  ];

  return (
    <section
      id="about"
      className={`py-24 transition-colors duration-300 relative ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-sky-500 font-bold">
            👨💻 Passion & Professionalism
          </span>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-950'
            }`}
          >
            About Me
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Short bio / value props */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <h3
              className={`font-display font-bold text-2xl leading-snug sm:text-3xl ${
                isDarkMode ? 'text-slate-100' : 'text-slate-800'
              }`}
            >
              Building High-Performing Interfaces for Brand Authority & Conversions
            </h3>

            <p className={`text-base leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Hello! I'm Farhan, a developer, digital designer, and marketing strategist. Over the last 5 years, I have collaborated with small business owners, high-profile startups, and agency partners to breathe life into their online products.
            </p>

            <p className={`text-base leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              I don't just "make websites." I coordinate high-speed client acquisition engines. I balance beautiful geometric micro-interactions with structural SEO frameworks to rank on Google while keeping absolute mobile responsive speed.
            </p>

            {/* Core credentials checklist */}
            <div className="space-y-3.5 pt-4">
              <div className="flex items-center gap-3">
                <span className="p-1 rounded-lg bg-sky-500/15 text-sky-500">
                  <ShieldCheck size={18} />
                </span>
                <span className="text-sm font-semibold">Clean, performant TypeScript & modern tech frameworks</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="p-1 rounded-lg bg-sky-500/15 text-sky-500">
                  <ShieldCheck size={18} />
                </span>
                <span className="text-sm font-semibold">Strategic layout hierarchies with 100% conversion focus</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="p-1 rounded-lg bg-sky-500/15 text-sky-500">
                  <ShieldCheck size={18} />
                </span>
                <span className="text-sm font-semibold">Incomparable mobile-first styling and load speed</span>
              </div>
            </div>

            {/* Quick stats grid */}
            <div className={`p-6 rounded-2xl border text-left mt-8 ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div className="flex items-center gap-3 text-sky-500 font-bold text-sm mb-2">
                <MapPin size={16} /> Location: Global / Digital Nomad
              </div>
              <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                Serving clients worldwide. Fluent communication, asynchronous workspace excellence, and reliable support delivery.
              </p>
            </div>
          </div>

          {/* Right Column: Tabbed experience / skills */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Filter buttons */}
            <div className={`p-1.5 rounded-2xl flex gap-1 border ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}>
              <button
                onClick={() => setActiveTab('journey')}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                  activeTab === 'journey'
                    ? 'bg-sky-500 text-white shadow-md'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                Journey Timeline
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                  activeTab === 'skills'
                    ? 'bg-sky-500 text-white shadow-md'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                Skills & Expertise
              </button>
              <button
                onClick={() => setActiveTab('achievements')}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${
                  activeTab === 'achievements'
                    ? 'bg-sky-500 text-white shadow-md'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                Achievements
              </button>
            </div>

            {/* Tab content */}
            <div>
              {activeTab === 'journey' && (
                <div className="relative border-l-2 border-slate-200 dark:border-slate-800 pl-6 ml-4 space-y-10 py-2">
                  {timeline.map((event, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="relative"
                    >
                      {/* Timeline dot */}
                      <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 border-2 border-sky-500" />

                      <div className="space-y-1.5">
                        <h4 className={`font-display font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                          {event.title}
                        </h4>
                        <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                          {event.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-6">
                  <div className="mb-4">
                    <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      Fusing web artistry with solid code architecture. Tested systems across demanding markets like elite e-commerce layout design, structural SEO frameworks, and conversion rates:
                    </p>
                  </div>
                  {skills.map((skill, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                        <span className={isDarkMode ? 'text-slate-200' : 'text-slate-700'}>{skill.name}</span>
                        <span className="text-sky-500">{skill.level}%</span>
                      </div>
                      <div className={`h-2.5 rounded-full w-full relative overflow-hidden ${
                        isDarkMode ? 'bg-slate-900' : 'bg-slate-200'
                      }`}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className={`h-full rounded-full transition-all ${skill.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {accomplishments.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className={`p-6 rounded-2xl border flex flex-col justify-between ${
                        isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                      }`}
                    >
                      <div className="space-y-2">
                        <h4 className="font-display font-extrabold text-3xl text-sky-500">{item.metric}</h4>
                        <p className={`font-display font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                          {item.text}
                        </p>
                        <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {item.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
