import { useState } from 'react';
import { Mail, Linkedin, Github, MessageSquare, Sparkles, Send, CheckCircle2, ShieldCheck, Terminal, ArrowRight } from 'lucide-react';
import { useTheme } from '../components/ThemeContext';
import { PERSONAL_INFO } from '../data';
import PageTransition from '../components/PageTransition';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const { theme } = useTheme();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Luxury E-Commerce');
  const [message, setMessage] = useState('');
  
  // Submission orchestration state
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitting(true);
    setStatusMsg('Syncing secure workspace parameters...');

    // Cyberpunk transmission logging simulation stages
    setTimeout(() => {
      setStatusMsg('Compiling project specification modules...');
    }, 1200);

    setTimeout(() => {
      setStatusMsg('Signing encryption headers with Umesh Besta Key...');
    }, 2400);

    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setStatusMsg('');
    }, 3600);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setProjectType('Luxury E-Commerce');
    setMessage('');
    setSuccess(false);
  };

  const projectTypes = [
    'Luxury E-Commerce',
    'AI SaaS Dashboard',
    'Corporate Branding Hub',
    'Custom React Application',
    'Other Bespoke Sprints'
  ];

  return (
    <PageTransition>
      <div className="relative min-h-screen pt-28 pb-20 overflow-x-hidden">
        
        {/* Decorative elements */}
        <div className="absolute top-[10%] left-[8%] w-[350px] h-[350px] rounded-full bg-purple-900/10 dark:bg-purple-950/15 blur-[120px] pointer-events-none select-none z-0 animate-glow-pulse" />
        <div className="absolute bottom-[10%] right-[3%] w-[400px] h-[400px] rounded-full bg-indigo-900/10 dark:bg-indigo-950/10 blur-[130px] pointer-events-none select-none z-0 animate-glow-pulse" style={{ animationDelay: '2s' }} />

        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16 relative z-10">
          
          {/* TOP HEADER */}
          <div className="text-left space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
              <span className="w-2 h-[1px] bg-purple-500" />
              ORBITAL INTAKE
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-zinc-900 dark:text-white tracking-tight lead-none">
              Let's Build Something <br />
              <span className="bg-gradient-to-r from-purple-600 via-indigo-500 to-fuchsia-500 bg-clip-text text-transparent dark:from-purple-400 dark:via-purple-300 dark:to-indigo-300">Extraordinary Together</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl font-sans">
              Deploying a pristine brand system starts with a single dialogue. Map out your parameters or select your communication channel.
            </p>
          </div>

          {/* TWO COLUMN GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            
            {/* LEFT COLUMN: CONTACT CHANNELS */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="space-y-4">
                <h3 className="font-display font-bold text-lg text-zinc-950 dark:text-zinc-50 uppercase font-mono tracking-wider">// Intake Channels</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans max-w-sm">
                  Prefer directly launching a conversation thread? Select coordinates below:
                </p>
              </div>

              {/* Dynamic Channels Stack */}
              <div className="space-y-4">
                {/* 1. Direct Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className={`p-5 rounded-2xl border flex items-center gap-5 transition-all duration-350 group ${
                    theme === 'dark'
                      ? 'bg-[#090214]/65 border-purple-950/60 hover:bg-purple-950/20 hover:border-purple-600/30'
                      : 'bg-white border-purple-100 hover:border-purple-300 shadow-xs'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform duration-300">
                    <Mail size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold">EMAIL INTAKE</span>
                    <h4 className="font-display font-bold text-base text-zinc-900 group-hover:text-purple-600 dark:text-zinc-50 dark:group-hover:text-purple-400 transition-colors">
                      {PERSONAL_INFO.email}
                    </h4>
                  </div>
                </a>

                {/* 2. WhatsApp Direct Chat */}
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`p-5 rounded-2xl border flex items-center gap-5 transition-all duration-350 group ${
                    theme === 'dark'
                      ? 'bg-[#090214]/65 border-purple-950/60 hover:bg-purple-950/20 hover:border-purple-600/30'
                      : 'bg-white border-purple-100 hover:border-purple-300 shadow-xs'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform duration-300">
                    <MessageSquare size={18} />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-purple-600 dark:text-purple-400 font-bold">INSTANT SECURE MESSAGE</span>
                    <h4 className="font-display font-bold text-base text-zinc-900 group-hover:text-purple-600 dark:text-zinc-50 dark:group-hover:text-purple-400 transition-colors">
                      Chat on WhatsApp
                    </h4>
                  </div>
                </a>

                {/* 3. Professional Networks LinkedIn / Github */}
                <div className={`p-5 rounded-2xl border space-y-4 ${
                  theme === 'dark' ? 'bg-[#090214]/65 border-purple-950/60' : 'bg-white border-purple-100 shadow-xs'
                }`}>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">PROFESSIONAL SHIELDS</span>
                  
                  <div className="flex items-center gap-4">
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 px-4 py-3 rounded-xl border border-purple-200/10 dark:border-purple-900/30 bg-purple-500/5 hover:bg-purple-500/10 text-xs font-mono font-bold tracking-wider text-purple-600 dark:text-purple-400 uppercase text-center flex items-center justify-center gap-2 transition-colors"
                    >
                      <Linkedin size={14} />
                      LinkedIn
                    </a>
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 px-4 py-3 rounded-xl border border-purple-200/10 dark:border-purple-900/30 bg-purple-500/5 hover:bg-purple-500/10 text-xs font-mono font-bold tracking-wider text-purple-600 dark:text-purple-400 uppercase text-center flex items-center justify-center gap-2 transition-colors"
                    >
                      <Github size={14} />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: PREMIUM FORM / SUCCESS SPLASH */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {/* 1. SUCCESS SCREEN */}
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className={`p-8 sm:p-12 rounded-3xl border text-center space-y-6 ${
                      theme === 'dark' ? 'bg-[#090214]/65 border-purple-600/30' : 'bg-white border-purple-300 shadow-lg'
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={32} />
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display font-black text-2xl sm:text-3xl text-zinc-950 dark:text-white">
                        Transmission Received!
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans max-w-md mx-auto">
                        Your project parameters have been uploaded successfully. Umesh Besta's agency key will compile a bespoke visual ergonomics proposal and reach out to you within 24 standard hours.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl font-mono text-[10px] leading-relaxed dark:bg-purple-950/20 text-purple-600 dark:text-purple-300 border border-purple-500/10 max-w-sm mx-auto text-left">
                      <span className="font-bold flex items-center gap-1 text-green-500">
                        <Terminal size={11} /> 
                        CONSOLE_LOG_SYNCED
                      </span>
                      <span>HASH: {Math.random().toString(36).substring(2, 10).toUpperCase()} // SECURE_SSL_ACTIVE</span>
                    </div>

                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl font-mono text-xs font-extrabold tracking-widest bg-purple-600 hover:bg-purple-500 text-white transition-colors"
                    >
                      TRANSMIT NEW PARAMETERS
                    </button>
                  </motion.div>
                ) : submitting ? (
                  /* 2. CYBERPUNK SUBMISSION CONSOLE LOGGER */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 sm:p-12 rounded-3xl border bg-[#05010a] border-purple-700/30 text-left min-h-[380px] flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-purple-400 font-mono text-xs">
                        <Terminal size={13} className="animate-pulse" />
                        <span>COSMIC CONSOLE INTEL v2.06</span>
                      </div>
                      <div className="h-[1px] bg-purple-950/55 w-full" />
                    </div>

                    <div className="space-y-6 py-8">
                      {/* Interactive spinner */}
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                        <span className="font-mono text-sm font-bold text-white tracking-wide animate-pulse">
                          {statusMsg}
                        </span>
                      </div>

                      {/* Decoy compilation logs */}
                      <div className="font-mono text-[10px] text-zinc-500 space-y-1 select-none leading-relaxed">
                        <p>&gt; Connection established with secure backend router</p>
                        <p>&gt; Payload sizing evaluation: OK (3.5kb)</p>
                        <p>&gt; Tokenizing parameters client_intent_flow...</p>
                        <p>&gt; Applying custom brand filters: WebDesignPortfolio</p>
                      </div>
                    </div>

                    <div className="text-[9px] font-mono text-purple-800 tracking-wider">
                      DO NOT REFRESH OR CLOSE INTERFACE. TRANSMISSION ACTIVE.
                    </div>
                  </motion.div>
                ) : (
                  /* 3. CORE CONTACT FORM */
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 sm:p-8 rounded-3xl border space-y-6 relative ${
                      theme === 'dark'
                        ? 'bg-[#090214]/65 border-purple-950/60'
                        : 'bg-white border-purple-100 shadow-md'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-extrabold text-lg text-zinc-950 dark:text-zinc-50 uppercase font-mono tracking-wider">// Project Form</h4>
                      <Sparkles size={16} className="text-purple-500" />
                    </div>

                    <div className="space-y-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label htmlFor="form-name" className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 dark:text-purple-300 font-extrabold block">
                          Client Coordinate / Name
                        </label>
                        <input
                          id="form-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Victor Vance"
                          className={`w-full px-4 py-3 rounded-xl text-sm font-sans transition-all border outline-none ${
                            theme === 'dark'
                              ? 'bg-purple-950/10 border-purple-900/30 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500'
                              : 'bg-neutral-50 border-neutral-200 text-zinc-900 focus:border-purple-600 focus:bg-white'
                          }`}
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1">
                        <label htmlFor="form-email" className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 dark:text-purple-300 font-extrabold block">
                          Secure Email channel
                        </label>
                        <input
                          id="form-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. victor@vanceventures.com"
                          className={`w-full px-4 py-3 rounded-xl text-sm font-sans transition-all border outline-none ${
                            theme === 'dark'
                              ? 'bg-purple-950/10 border-purple-900/30 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500'
                              : 'bg-neutral-50 border-neutral-200 text-zinc-900 focus:border-purple-600 focus:bg-white'
                          }`}
                        />
                      </div>

                      {/* Project Type Select */}
                      <div className="space-y-1">
                        <label htmlFor="form-project-type" className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 dark:text-purple-300 font-extrabold block">
                          Design Sprints / Orbit Specs
                        </label>
                        <select
                          id="form-project-type"
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl text-sm font-sans transition-all border outline-none ${
                            theme === 'dark'
                              ? 'bg-[#0f0723] border-purple-900/30 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500'
                              : 'bg-neutral-50 border-neutral-200 text-zinc-900 focus:border-purple-600 focus:bg-white'
                          }`}
                        >
                          {projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Message input */}
                      <div className="space-y-1">
                        <label htmlFor="form-message" className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 dark:text-purple-300 font-extrabold block">
                          Proposal Scope & Requirements
                        </label>
                        <textarea
                          id="form-message"
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Provide target audience, website metrics goals, or figma designs coordinates..."
                          className={`w-full px-4 py-3 rounded-xl text-sm font-sans transition-all border outline-none resize-none ${
                            theme === 'dark'
                              ? 'bg-purple-950/10 border-purple-900/30 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500'
                              : 'bg-neutral-50 border-neutral-200 text-zinc-900 focus:border-purple-600 focus:bg-white'
                          }`}
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl text-white font-mono text-xs font-extrabold tracking-widest uppercase bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg shadow-purple-600/10 active:scale-95 transition-transform flex items-center justify-center gap-2 group"
                    >
                      TRANSMIT SPECIFICATION
                      <Send size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </PageTransition>
  );
}
