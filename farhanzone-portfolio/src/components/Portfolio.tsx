import React, { useState } from 'react';
import { ExternalLink, Github, ArrowUpRight, FolderGit, LayoutGrid, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

// Import our custom generated project layouts
import projectWebImg from '../assets/images/project_web_1780944114171.png';
import projectEcomImg from '../assets/images/project_ecom_1780944130357.png';
import projectSeoImg from '../assets/images/project_seo_1780944148930.png';

interface PortfolioProps {
  isDarkMode: boolean;
}

export default function Portfolio({ isDarkMode }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'web-design' | 'ecommerce' | 'seo-marketing' | 'graphic-design'>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web-design', label: 'Web Design' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'seo-marketing', label: 'SEO & Marketing' },
    { id: 'graphic-design', label: 'Graphic Design' },
  ];

  const projects: Project[] = [
    {
      id: 'proj1',
      title: 'Luminary AI SaaS Landing Page',
      category: 'web-design',
      description: 'A luxurious custom dark UI concept designed for a futuristic SaaS model platform, featuring interactive glassmorphism components, vibrant glowing accents, and micro-animations.',
      image: projectWebImg,
      demoUrl: 'https://luminary-ai-demo.example.com',
      githubUrl: 'https://github.com/farhanzone/luminary-ai-saas',
      tags: ['React', 'Tailwind v4', 'Figma UX', 'Motion'],
    },
    {
      id: 'proj2',
      title: 'Aurora Luxury Chrono E-com',
      category: 'ecommerce',
      description: 'Minimalist high-end wrist-watch e-commerce storefront layout, with complex checkout integrations, structured grids, fluid filtering systems, and optimized product loading.',
      image: projectEcomImg,
      demoUrl: 'https://aurora-chrono-luxury.example.com',
      githubUrl: 'https://github.com/farhanzone/aurora-chrono-ecom',
      tags: ['Shopify Liquid', 'Alpine.js', 'Tailwind', 'Stripe Core'],
    },
    {
      id: 'proj3',
      title: 'RankCore SEO Growth Analytics',
      category: 'seo-marketing',
      description: 'A powerful business stats dashboard showcasing dynamic charts and search trajectory metrics. Built to streamline ranking indexes, site speed audits, and organic flow paths.',
      image: projectSeoImg,
      demoUrl: 'https://rankcore-seo-dashboard.example.com',
      githubUrl: 'https://github.com/farhanzone/rankcore-seo-optimizer',
      tags: ['React Native', 'Recharts D3', 'SEO Technical', 'Vite'],
    },
    {
      id: 'proj4',
      title: 'Viper Minimalist Cyber Landing Screen',
      category: 'web-design',
      description: 'A dark cyber-themed marketing landing page with striking geometric typography, smooth parallax canvas elements, and a perfect 100/100 Google Lighthouse speed index.',
      image: 'https://picsum.photos/seed/cybercyber/800/600',
      demoUrl: 'https://viper-cyber-minimalist.example.com',
      githubUrl: 'https://github.com/farhanzone/viper-cyberpunk',
      tags: ['Vite', 'TypeScript', 'Tailwind CSS', 'WebGl'],
    },
    {
      id: 'proj5',
      title: 'Apex Brand Vector Visual Identity',
      category: 'graphic-design',
      description: 'Full luxury cosmetic brandbook guidelines, custom geometric logo, high-fidelity packaging mockups, responsive letterhead kits, and official presentation templates.',
      image: 'https://picsum.photos/seed/cosmetics/800/600',
      demoUrl: 'https://apex-cosmetics-brandbook.example.com',
      tags: ['Adobe Illustrator', 'Figma Core', 'Brand Strategy', 'Concept Graphic'],
    },
    {
      id: 'proj6',
      title: 'Solitude Outdoor Apparel Store',
      category: 'ecommerce',
      description: 'Fully responsive e-commerce retail store featuring dark glassmorphic catalog layouts, smooth sliding side drawers for shopping cart, and automatic currency converters on geolocation.',
      image: 'https://picsum.photos/seed/outdoorclothing/800/600',
      demoUrl: 'https://solitude-outdoor-store.example.com',
      githubUrl: 'https://github.com/farhanzone/solitude-apparel',
      tags: ['Nextjs', 'Tailwind v3', 'GraphQL', 'Shopify Admin'],
    },
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className={`py-24 transition-colors duration-300 relative ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-sky-500 font-bold">
            💼 Verified Accomplishments
          </span>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-950'
            }`}
          >
            My Portfolio
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto rounded-full" />
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Explore selected digital products designed to drive engagement, rankings, and sales. Use categories to filter.
          </p>
        </div>

        {/* Filter categories tabs - horizontally scrollable on small screens */}
        <div className="flex justify-center mb-12">
          <div className={`p-1.5 rounded-2xl flex gap-1 border overflow-x-auto max-w-full no-scrollbar px-2 py-1 ${
            isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`py-2.5 px-6 text-xs font-bold uppercase tracking-wider rounded-xl transition-all whitespace-nowrap shrink-0 text-center ${
                  selectedCategory === cat.id
                    ? 'bg-sky-500 text-white shadow-md'
                    : isDarkMode
                    ? 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid with AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`rounded-2xl border text-left flex flex-col justify-between group transition-all overflow-hidden ${
                  isDarkMode
                    ? 'bg-slate-900/40 border-slate-900 shadow-xl shadow-slate-950/40 hover:border-slate-800'
                    : 'bg-white border-slate-200 shadow-md shadow-slate-200/40 hover:border-slate-300'
                }`}
              >
                {/* Image Showcase Container */}
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />

                  {/* Category Chip tag Overlay */}
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] font-bold uppercase font-mono tracking-wider bg-slate-950/70 backdrop-blur-md text-sky-400 py-1.5 px-3 rounded-full border border-white/5">
                      {project.category.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Dark Glass Overlay with hover reveal link */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-sky-500 hover:bg-sky-600 text-white rounded-full shadow-lg transition-transform hover:scale-110"
                      title="Live Demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full border border-slate-800 shadow-lg transition-transform hover:scale-110"
                        title="View Source on GitHub"
                      >
                        <Github size={18} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Content / Descriptions */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className={`text-[10px] font-mono tracking-wide px-2 py-0.5 rounded-md border ${
                            isDarkMode
                              ? 'bg-slate-900/60 border-slate-800 text-slate-400'
                              : 'bg-slate-50 border-slate-200 text-slate-600'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3 className={`font-display font-bold text-lg leading-snug ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-450' : 'text-slate-600'}`}>
                      {project.description}
                    </p>
                  </div>

                  {/* Footer links */}
                  <div className="pt-6 mt-6 border-t border-dashed border-slate-800/10 dark:border-slate-800/50 flex items-center justify-between">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-bold text-sky-500 hover:text-sky-400 group/link"
                    >
                      Explore Project
                      <ArrowUpRight size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </a>

                    <span className="text-[10px] font-mono text-slate-500">
                      ID: {project.id.toUpperCase()}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
