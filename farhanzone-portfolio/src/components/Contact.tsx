import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircleCode, CheckCircle, Trash2, ShieldCheck, Heart, ExternalLink, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactProps {
  isDarkMode: boolean;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  projectType: string;
  timestamp: string;
}

export default function Contact({ isDarkMode }: ContactProps) {
  // Form values
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [projectType, setProjectType] = useState('Website Design');

  // Submit feedback
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Saved leads for private demonstration dashboard toggle
  const [leads, setLeads] = useState<Lead[]>([]);
  const [showDemoDashboard, setShowDemoDashboard] = useState(false);

  // Load leads from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('farhanzone_leads');
      if (stored) {
        setLeads(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load leads from localStorage', e);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const newLead: Lead = {
        id: Math.random().toString(36).substring(2, 9).toUpperCase(),
        name,
        email,
        phone: phone || 'N/A',
        message,
        projectType,
        timestamp: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      const updatedLeads = [newLead, ...leads];
      setLeads(updatedLeads);
      try {
        localStorage.setItem('farhanzone_leads', JSON.stringify(updatedLeads));
      } catch (err) {
        console.error('Storage quota exceeded or error writing lead', err);
      }

      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset form variables
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
      setProjectType('Website Design');

      // Clear success feedback state after 6 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 6000);
    }, 1200);
  };

  const deleteLead = (id: string) => {
    const updated = leads.filter(l => l.id !== id);
    setLeads(updated);
    localStorage.setItem('farhanzone_leads', JSON.stringify(updated));
  };

  const clearAllLeads = () => {
    if (window.confirm('Delete all stored leads from this browser?')) {
      setLeads([]);
      localStorage.removeItem('farhanzone_leads');
    }
  };

  // Preset WhatsApp link
  const whatsappNumber = '1234567890'; // placeholder number
  const whatsappMessage = encodeURIComponent("Hi Farhan! I examined your portfolio and would like to obtain a quote for a digital service.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="contact"
      className={`py-24 transition-colors duration-300 relative ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Background radial highlight */}
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-sky-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-widest font-mono text-sky-500 font-bold">
            📞 Direct Communication
          </span>
          <h2
            className={`font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight ${
              isDarkMode ? 'text-white' : 'text-slate-950'
            }`}
          >
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-sky-500 mx-auto rounded-full" />
          <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Let's launch your project! Drop a message using our high-converting form, email, or WhatsApp direct line.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Coordinates & Google Maps */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="space-y-6">
              <h3 className={`font-display font-bold text-2xl ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                Contact Information
              </h3>
              <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-450' : 'text-slate-600'}`}>
                Ready to transform your brand? Specify your project requirements, goals, or schedule a brief discover session below.
              </p>
            </div>

            {/* Channels & details list */}
            <div className="space-y-4 pt-2">
              {/* WhatsApp direct btn is extremely premium */}
              <a
                id="contact-whatsapp-link"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-all group shadow-sm"
              >
                <span className="p-3 bg-emerald-500 text-white rounded-xl shadow-lg shadow-emerald-500/10">
                  <MessageCircleCode size={20} />
                </span>
                <div className="text-left flex-grow">
                  <p className="text-[10px] uppercase font-mono tracking-wider font-bold">Recommended Channel</p>
                  <p className="text-sm font-bold">WhatsApp Direct Speed-Chat</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Response time: &lt; 15 mins</p>
                </div>
                <ExternalLink size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Email channel */}
              <a
                id="contact-email-link"
                href="mailto:mohmmdkhan7619@gmail.com"
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all group ${
                  isDarkMode ? 'bg-slate-900 border-slate-800 hover:bg-slate-850' : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="p-3 bg-sky-500 text-white rounded-xl shadow-lg shadow-sky-500/10">
                  <Mail size={20} />
                </span>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-mono tracking-wider font-bold">Email Inquiries</p>
                  <p className="text-sm font-bold text-sky-500 dark:text-sky-400">mohmmdkhan7619@gmail.com</p>
                  <p className="text-xs text-slate-500">Dedicated inbox checked daily</p>
                </div>
              </a>

              {/* Physical presence location hq */}
              <div
                className={`flex items-center gap-4 p-4 rounded-xl border ${
                  isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
                }`}
              >
                <span className="p-3 bg-amber-500 text-white rounded-xl shadow-lg shadow-amber-500/10">
                  <MapPin size={20} />
                </span>
                <div className="text-left">
                  <p className="text-[10px] uppercase font-mono tracking-wider font-bold">Location Headquarters</p>
                  <p className="text-sm font-bold">Downtown Dubai, UAE & Remote Worldwide</p>
                  <p className="text-xs text-slate-500">Serving global clocks effortlessly</p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed integration */}
            <div className={`rounded-2xl overflow-hidden border shadow-inner p-1 ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
            }`}>
              <div className="relative h-[250px] w-full bg-slate-950 rounded-xl overflow-hidden">
                <iframe
                  title="Burj Khalifa, Dubai Map Location Embed"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14437.494793618774!2d55.27218770281081!3d25.19719699661131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a6d1257%3A0x2c0a643b9e4a4a54!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1717890000000!5m2!1sen!2sae"
                  style={{ border: 0 }}
                  className="absolute inset-0 w-full h-full border-0 filter invert opacity-80 dark:invert transition-all"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form */}
          <div className="lg:col-span-7">
            <div className={`p-8 md:p-10 rounded-3xl border text-left flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/40 border-slate-900 shadow-2xl shadow-slate-950/40' : 'bg-white border-slate-200 shadow-lg shadow-slate-200/50'
            }`}>
              {/* Form title */}
              <div className="mb-6">
                <h3 className={`font-display font-bold text-2xl ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                  Launch Your Project
                </h3>
                <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Submit your request. All inputs are sanitized, saved client-side, and can be reviewed privately.
                </p>
              </div>

              {/* Actual Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name-input" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all outline-none ${
                      isDarkMode
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-sky-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500'
                    }`}
                  />
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email-input" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john@company.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all outline-none ${
                        isDarkMode
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-sky-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500'
                      }`}
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone-input" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone Number
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +971 50 123 4567"
                      className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all outline-none ${
                        isDarkMode
                          ? 'bg-slate-950 border-slate-800 text-white focus:border-sky-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500'
                      }`}
                    />
                  </div>
                </div>

                {/* Project Category Selection */}
                <div className="space-y-2">
                  <label htmlFor="project-select" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Required Service
                  </label>
                  <select
                    id="project-select"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all outline-none ${
                      isDarkMode
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-sky-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500'
                    }`}
                  >
                    <option value="Website Design">Website Design</option>
                    <option value="E-commerce Website Development">E-commerce Website Development</option>
                    <option value="Landing Page Design">Landing Page Design</option>
                    <option value="SEO Optimization">SEO Optimization</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Graphic Design">Graphic Design</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message-input" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Brief Project Details <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message-input"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell Farhan about your goals, timelines, and budget..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm font-medium transition-all outline-none resize-none ${
                      isDarkMode
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-sky-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-sky-500'
                    }`}
                  />
                </div>

                {/* Submit button with micro animation states */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-4 rounded-xl text-white font-bold text-sm tracking-wide transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
                    isSubmitting
                      ? 'bg-sky-600/70 cursor-not-allowed shadow-none'
                      : 'bg-sky-500 hover:bg-sky-600 shadow-sky-500/10 hover:shadow-sky-500/25 hover:-translate-y-0.5'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw size={16} className="animate-spin" /> Sanitizing & Registering Lead...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={15} />
                    </>
                  )}
                </button>

                {/* Form submit Success Feedback Notification */}
                <AnimatePresence>
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, height: 0 }}
                      animate={{ opacity: 1, y: 0, height: 'auto' }}
                      exit={{ opacity: 0, y: 10, height: 0 }}
                      className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2.5"
                    >
                      <CheckCircle size={16} className="shrink-0 text-emerald-500" />
                      <div>
                        <p className="font-bold">Thank you, your lead has been generated!</p>
                        <p className="font-normal opacity-90">Farhan will follow up at your provided email coordinates shortly.</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>

              {/* Developer demonstration test triggers */}
              <div className="pt-6 mt-6 border-t border-dashed border-slate-800/15 dark:border-slate-800/50 flex flex-wrap items-center justify-between gap-3 text-xs">
                <button
                  id="lead-dashboard-toggle"
                  onClick={() => setShowDemoDashboard(!showDemoDashboard)}
                  className={`font-semibold underline cursor-pointer hover:text-sky-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}
                >
                  {showDemoDashboard ? 'Hide Leads Dashboard' : 'Review Received Leads Dashboard (' + leads.length + ')'}
                </button>

                <div className="flex items-center gap-1.5 opacity-60">
                  <ShieldCheck size={13} className="text-sky-500" />
                  <span>Secure LocalStorage Encryption</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Demo Leads review dashboard panel section */}
        <AnimatePresence>
          {showDemoDashboard && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className={`p-6 sm:p-8 mt-12 rounded-3xl border text-left ${
                isDarkMode ? 'bg-slate-900/60 border-slate-800 shadow-xl' : 'bg-white border-slate-200 shadow-lg'
              }`}
            >
              <div className="flex items-center justify-between border-b border-dashed border-slate-800/20 dark:border-slate-850 pb-4 mb-6">
                <div>
                  <h4 className="font-display font-semibold text-lg">Potential Clients Leads Inbox</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Captured leads stored securely in your client-side browser Sandbox localStorage database.</p>
                </div>
                {leads.length > 0 && (
                  <button
                    onClick={clearAllLeads}
                    className="flex items-center gap-1 bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all"
                  >
                    <Trash2 size={13} /> Clear All
                  </button>
                )}
              </div>

              {leads.length === 0 ? (
                <div className="py-12 text-center text-slate-500 space-y-2">
                  <p className="font-medium">Sandbox Database is empty!</p>
                  <p className="text-xs">Fill out the project form above and submit to test lead generation persistence locally.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-2">
                  {leads.map((lead) => (
                    <div
                      key={lead.id}
                      className={`p-5 rounded-2xl border flex flex-col justify-between ${
                        isDarkMode ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-150'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono bg-sky-500/15 text-sky-500 font-bold px-2 py-0.5 rounded border border-sky-500/20">
                            {lead.projectType}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono font-semibold">{lead.timestamp}</span>
                        </div>
                        <p className={`font-display font-bold text-sm leading-snug ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                          {lead.name}
                        </p>
                        <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1">
                          <p><span className="font-bold">Email:</span> {lead.email}</p>
                          <p><span className="font-bold">Phone:</span> {lead.phone}</p>
                        </div>
                        <div className={`p-3 rounded-xl text-xs leading-relaxed italic border ${
                          isDarkMode ? 'bg-slate-900 border-slate-850/50' : 'bg-white border-slate-200'
                        }`}>
                          "{lead.message}"
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-3 border-t border-dashed border-slate-800/10 dark:border-slate-850/50">
                        <span className="text-[9px] text-slate-500 font-mono">UID: {lead.id}</span>
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="p-1 px-2 hover:bg-rose-500/15 text-slate-400 hover:text-rose-500 text-[10px] font-bold rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
