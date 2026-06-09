import React from 'react';
import { Laptop, ShoppingBag, Rocket, Compass, Search, Target, Palette, CheckCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Service } from '../types';

interface ServicesProps {
  isDarkMode: boolean;
}

export default function Services({ isDarkMode }: ServicesProps) {
  const services: Service[] = [
    {
      id: 'web-design',
      title: 'Website Design',
      description: 'Stunning premium Figma concepts converted into fully responsive web products. Structured layout, flawless typography pairings, custom-tailored branding aesthetics, and beautiful micro-animations.',
      iconName: 'laptop',
      features: ['Wireframing & UX Prototyping', 'Custom Webflow or Code setups', 'Perfect Mobile Responsive', 'Fast Page Load Speeds'],
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Website Development',
      description: 'Elegant online shop layouts engineered to display inventory premiumly and convert sessions into revenue. Built with Shopify, custom headless platforms, or standard modern WooCommerce integrations.',
      iconName: 'shopping-bag',
      features: ['Catalog & Product Customization', 'Seamless Stripe / Checkout setup', 'Inventory & Coupon integration', 'Detailed Sales Analytics Dashboard'],
    },
    {
      id: 'landing-page',
      title: 'Landing Page Design',
      description: 'High-conversion single-screen layouts meticulously structured to pitch SaaS features, capture business leads, or launch product releases. Designed scientifically around customer psychological anchors.',
      iconName: 'rocket',
      features: ['Optimized Lead Forms & Maps', 'High-Trust Testimonial grids', 'A/B Testing Friendly layouts', 'Strong Call-To-Action (CTA) design'],
    },
    {
      id: 'seo',
      title: 'SEO Optimization',
      description: 'Step-by-step keyword targeting, clean semantic technical structure, high-speed Core Web Vitals optimization, and continuous ranking strategies designed to lift your brand to the top slots of Google search.',
      iconName: 'search',
      features: ['On-Page Content Architecture', 'Speed & Loading Index Optimization', 'Google Search Console setups', 'Competitor keyword analysis'],
    },
    {
      id: 'marketing',
      title: 'Social Media Marketing',
      description: 'Complete creative channel control. Eye-catching modern high-contrast marketing flyers, target campaign blueprints, dynamic reels editing, and consistent posting grids that spark engagement cycles.',
      iconName: 'target',
      features: ['Content Scheduling & Themes', 'Visual Instagram & LinkedIn layouts', 'Community Outreach Plans', 'Performance Ad Design'],
    },
    {
      id: 'graphic',
      title: 'Graphic Design',
      description: 'Stunning visual identities, master logo systems, premium vector business cards, PDF brandbooks, and editorial illustrations crafted meticulously to reflect luxury brand standards.',
      iconName: 'palette',
      features: ['Creative Logo & Brand Identity', 'Vector Mockups & Print layouts', 'Cohesive Custom Color Schemes', 'Marketing Material & Merchandise'],
    },
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'laptop':
        return <Laptop className="w-7 h-7 text-sky-500" />;
      case 'shopping-bag':
        return <ShoppingBag className="w-7 h-7 text-sky-500" />;
      case 'rocket':
        return <Rocket className="w-7 h-7 text-sky-500" />;
      case 'search':
        return <Search className="w-7 h-7 text-sky-500" />;
      case 'target':
        return <Target className="w-7 h-7 text-sky-500" />;
      case 'palette':
        return <Palette className="w-7 h-7 text-sky-500" />;
      default:
        return <Compass className="w-7 h-7 text-sky-500" />;
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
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
      id="services"
      className={`py-24 transition-colors duration-300 relative ${
        isDarkMode ? 'bg-slate-900/40 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* Dynamic Background decor */}
      <div className="absolute top-[20%] right-[-5%] w-[300px] h-[300px] rounded-full bg-sky-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-sky-500 font-bold">
            🚀 Scalable Solutions
          </span>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-950'
            }`}
          >
            My Services
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto rounded-full" />
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Premium and responsive services tailored specifically to establish your digital authority, automate leads, and increase sales.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className={`p-8 rounded-2xl border text-left flex flex-col justify-between group transition-all duration-300 relative overflow-hidden ${
                isDarkMode
                  ? 'bg-slate-950 border-slate-900 shadow-xl shadow-slate-950/40 hover:border-sky-500/20'
                  : 'bg-white border-slate-200 shadow-md shadow-slate-200/50 hover:border-sky-500/40'
              }`}
            >
              {/* Highlight top border gradient on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Icon */}
                <div className={`p-4 rounded-xl border w-fit mb-6 transition-transform group-hover:scale-105 ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-sky-50 border-sky-100'
                }`}>
                  {getIcon(service.iconName)}
                </div>

                {/* Service Title */}
                <h3
                  className={`font-display font-bold text-xl mb-3 transition-colors ${
                    isDarkMode ? 'text-white group-hover:text-sky-400' : 'text-slate-950 group-hover:text-sky-500'
                  }`}
                >
                  {service.title}
                </h3>

                {/* Service Desc */}
                <p className={`text-sm leading-relaxed mb-6 transition-colors ${
                  isDarkMode ? 'text-slate-400 group-hover:text-slate-300' : 'text-slate-650'
                }`}>
                  {service.description}
                </p>

                {/* Feature bullet list */}
                <div className="space-y-2.5 pt-4 border-t border-dashed border-slate-800/10 dark:border-slate-800/50">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <CheckCircle size={14} className="text-amber-500 shrink-0" />
                      <span className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action trigger button */}
              <button
                onClick={handleScrollToContact}
                className="mt-8 flex items-center gap-1.5 text-xs font-bold font-mono tracking-wider text-sky-500 hover:text-sky-400 text-left cursor-pointer group"
              >
                REQUEST A QUOTE
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
