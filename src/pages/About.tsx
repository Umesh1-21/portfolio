import { Calendar, Briefcase, Award, ArrowUpRight, Compass, Eye, ShieldCheck, Heart } from 'lucide-react';
import { useTheme } from '../components/ThemeContext';
import { PERSONAL_INFO, MILESTONES, WHY_CHOOSE_ME, TESTIMONIALS } from '../data';
import PageTransition from '../components/PageTransition';
import { motion } from 'motion/react';

export default function About() {
  const { theme } = useTheme();

  return (
    <PageTransition>
      <div className="relative min-h-screen pt-28 pb-20 overflow-x-hidden">
        
        {/* Background Ambient Dust & Flairs */}
        <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] rounded-full bg-purple-900/10 dark:bg-purple-950/15 blur-[120px] pointer-events-none select-none z-0" />
        <div className="absolute top-[60%] right-[5%] w-[330px] h-[330px] rounded-full bg-fuchsia-900/5 dark:bg-fuchsia-950/10 blur-[130px] pointer-events-none select-none z-0" style={{ animationDelay: '3s' }} />

        {/* CONTAINER */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24 relative z-10">
          
          {/* HEADER HERO */}
          <div className="text-left space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
              <span className="w-2 h-[1px] bg-purple-500" />
              THE BRAND ARCHITECT
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-zinc-900 dark:text-white tracking-tight lead-none">
              Engineering High-End <br />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-300">Digital Aesthetics</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
              Umesh Besta is a web designer who operates at the intersection of conversion mechanics and high-end futuristic design. Find out what drives his core vision.
            </p>
          </div>

          {/* TWO COLUMN PERSONAL BRAND STORY */}
          <section id="our-story" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
            {/* Visual Column / Mission Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative rounded-3xl overflow-hidden p-6 border glass-panel-dark border-purple-500/20 text-white space-y-4 shadow-xl">
                {/* Visual Accent Layer */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-950/30 to-slate-950/35 z-0" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                      <Heart size={18} />
                    </div>
                    <span className="text-xs font-mono uppercase tracking-widest font-extrabold text-purple-300">MISSION STATEMENT</span>
                  </div>
                  
                  <p className="font-display text-lg sm:text-xl font-medium leading-relaxed italic text-zinc-100">
                    "To liberate premium visual brands from sterile templates—building responsive interactive platforms that drive exponential buyer conversions."
                  </p>

                  <div className="h-[1px] bg-purple-950/40 w-full" />

                  <div className="flex items-center gap-2 text-zinc-400 text-xs font-sans">
                    <Eye size={14} className="text-purple-400" />
                    <span>Vision: Set the standard of 2026 digital ergonomics.</span>
                  </div>
                </div>
              </div>

              {/* Headshot layout showcase (Small) */}
              <div className={`p-4 rounded-2xl border flex items-center gap-4 ${
                theme === 'dark' ? 'bg-[#090214]/65 border-purple-950/60' : 'bg-white border-purple-100 shadow-sm'
              }`}>
                <img
                  src="/src/assets/images/umesh_user_profile_1781177761734.png"
                  alt="Umesh Besta headshot mini"
                  className="w-12 h-12 rounded-full object-cover border border-purple-500/20"
                />
                <div className="text-left">
                  <h4 className="font-display font-bold text-sm text-zinc-950 dark:text-zinc-50">Umesh Besta</h4>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-purple-500">INDIPENDENT ART DIRECTOR</p>
                </div>
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display font-bold text-2xl text-zinc-950 dark:text-zinc-50">
                The Journey of Creative Precision
              </h3>
              
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans font-light">
                <p>
                  My story in digital arts began with a simple curiosity: <em>Why do some beautiful websites completely fail to generate leads, while mediocre layouts succeed?</em>
                </p>
                <p>
                  This led me to deep dive into conversion psychology, cognitive loading thresholds, and human-computer interactions. I realized that premium design isn't about unnecessary animations or complex elements. It is about <strong>intentionality</strong>.
                </p>
                <p>
                  Over the past six years, I have helped brands transition from cookie-cutter static layouts to award-winning digital experiences. Whether crafting customizable design libraries in Figma or coding high-speed components in React, my goal remains constant: elevate aesthetic value and spike revenue metrics.
                </p>
                <p>
                  Today, I lead design consultancy for selective agency clients, ensuring every pixel, curve, and loading node yields deep structural purpose.
                </p>
              </div>

              {/* Achievements stats columns */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-purple-200/5 dark:border-purple-950/25">
                <div className="space-y-1">
                  <span className="font-mono text-2xl font-black text-purple-600 dark:text-purple-400">98%</span>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Client Retention</p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-2xl font-black text-purple-600 dark:text-purple-400">5/5</span>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Satisfaction Score</p>
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-2xl font-black text-purple-600 dark:text-purple-400">100k+</span>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Conversion Leads Map</p>
                </div>
              </div>
            </div>
          </section>

          {/* WHY WORK WITH ME SECTION */}
          <section id="why-work-with-me" className="space-y-12">
            <div className="text-center space-y-3 max-w-xl mx-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                <span className="w-2 h-[1px] bg-purple-500" />
                Value Engine
              </div>
              <h2 className="font-display font-bold text-3xl text-neutral-900 dark:text-white tracking-tight">
                Value-Driven Creative Partnership
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                Why luxury watches, SaaS teams, and multi-million dollar e-commerce clients contract my bespoke systems.
              </p>
            </div>

            {/* Bento Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
              {WHY_CHOOSE_ME.map((reason, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden flex flex-col justify-between ${
                    theme === 'dark'
                      ? 'bg-[#090214]/65 border-purple-950/60 hover:bg-purple-950/20 hover:border-purple-600/40'
                      : 'bg-white border-purple-100 hover:border-purple-300 shadow-sm'
                  }`}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/[0.03] rounded-full blur-xl pointer-events-none" />
                  
                  <div className="space-y-4">
                    <span className="font-mono text-xs text-purple-600 dark:text-purple-400 font-extrabold select-none">
                      0{idx + 1} // FOCUS
                    </span>
                    <h3 className="font-display font-bold text-lg text-neutral-900 dark:text-white leading-snug">
                      {reason.title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-405 leading-relaxed font-sans">
                      {reason.description}
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between text-[10px] font-mono text-purple-500 dark:text-purple-400 font-bold select-none border-t border-purple-200/5 dark:border-purple-950/15 mt-4">
                    <span>STATUS: OPTIMIZED</span>
                    <Compass size={12} className="text-purple-400 animate-spin" style={{ animationDuration: '6s' }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* INTERACTIVE EXPERIENCE TIMELINE SECTION */}
          <section id="experience-timeline" className="space-y-12 border-t border-purple-200/5 dark:border-purple-950/25 pt-20">
            <div className="text-left space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                <span className="w-2 h-[1px] bg-purple-500" />
                Artistry Record
              </div>
              <h2 className="font-display font-bold text-3xl text-neutral-900 dark:text-white tracking-tight">
                Professional Milestones Timeline
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans animate-pulse">
                Click project parameters to explore timeline achievements and enterprise transformations.
              </p>
            </div>

            {/* Timeline Tree */}
            <div className="relative border-l border-purple-600/20 max-w-4xl ml-2 sm:ml-6 text-left space-y-12">
              {MILESTONES.map((milestone, idx) => (
                <div key={idx} className="relative pl-6 sm:pl-10 group">
                  {/* Orb node */}
                  <div className="absolute -left-[6px] top-1.5 w-3 h-3 rounded-full bg-purple-600 group-hover:bg-purple-400 transition-colors border border-black z-10" />

                  {/* Highlight aura */}
                  <div className="absolute -left-[14px] top-[1.5px] w-7 h-7 rounded-full bg-purple-600/10 dark:bg-purple-500/10 blur-xs opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Body Block */}
                  <div className={`p-6 rounded-2xl border transition-all duration-300 ${
                    theme === 'dark'
                      ? 'bg-[#0c061d]/50 border-purple-950/60 hover:border-purple-600/30'
                      : 'bg-white border-purple-100 hover:border-purple-300 shadow-sm'
                  }`}>
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs text-purple-600 dark:text-purple-400 font-extrabold select-none">
                        {milestone.year}
                      </span>
                      <span className="text-[10px] sm:text-xs font-mono tracking-wide text-zinc-400 block sm:inline">
                        <Briefcase size={12} className="inline mr-1 text-purple-400" />
                        {milestone.company}
                      </span>
                    </div>

                    {/* Role Title */}
                    <h3 className="font-display font-bold text-lg sm:text-xl text-zinc-950 dark:text-zinc-50 leading-snug mb-2">
                      {milestone.role}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-zinc-650 dark:text-zinc-400 leading-relaxed font-sans mb-4">
                      {milestone.description}
                    </p>

                    {/* Tags metrics */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-purple-200/5 dark:border-purple-950/25">
                      {milestone.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className={`px-2 py-0.5 rounded text-[9.5px] font-mono ${
                            theme === 'dark'
                              ? 'bg-purple-950/30 text-purple-300 border border-purple-900/40'
                              : 'bg-purple-50 text-purple-600 border border-purple-100'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CLIENT SATISFACTION HIGHLIGHT */}
          <section id="story-slider" className="pt-8 text-left">
            <div className={`p-8 sm:p-12 rounded-3xl border ${
              theme === 'dark' ? 'bg-[#090214]/65 border-purple-950/60' : 'bg-white border-purple-100 shadow-md'
            }`}>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="space-y-4 max-w-sm">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                    <Award size={20} />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-zinc-900 dark:text-white tracking-tight">
                    What Client Partners Assert
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed">
                    Testimonials validating Umesh Besta's premium conversion engineering capabilities.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
                  {TESTIMONIALS.map((t, i) => (
                    <div key={i} className="space-y-4 relative">
                      <p className="text-sm italic text-zinc-650 dark:text-zinc-300 leading-relaxed font-sans font-normal relative z-10">
                        "{t.quote}"
                      </p>
                      <div className="text-left pt-2 border-t border-purple-200/5 dark:border-purple-950/15">
                        <cite className="not-italic text-xs font-mono font-bold text-purple-600 dark:text-purple-400 uppercase">
                          {t.author}
                        </cite>
                        <p className="text-[10px] text-zinc-500 font-sans">{t.role} — {t.company}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
