import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Laptop, Palette, ShieldCheck, Mail, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../components/ThemeContext';
import { PERSONAL_INFO, STATS, PROJECTS, SKILLS_DATA } from '../data';
import PageTransition from '../components/PageTransition';
import { motion } from 'motion/react';

// Selected skill icons mapped dynamically for skills preview
const PREVIEW_SKILL_CARDS = [
  { name: 'Web Design', desc: 'Futuristic high-converting aesthetics calculated to hold client gaze.', icon: Palette },
  { name: 'UI/UX Design', desc: 'Flawless human routing structures mapping complex data flows.', icon: Laptop },
  { name: 'Figma Systems', desc: 'Atomic system structures making developer conversions brisk.', icon: ShieldCheck },
  { name: 'React & Tailwind', desc: 'Sleek component construction with high rendering velocity.', icon: Sparkles },
];

export default function Home() {
  const { theme } = useTheme();

  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-x-hidden pt-20">
        
        {/* HERO SECTION DECORATIONS (Nebulas and ambient spaces) */}
        <div className="absolute top-0 left-0 w-full h-[85vh] pointer-events-none select-none overflow-hidden z-0">
          {/* Nebula 1 */}
          <div className="absolute top-[20%] left-[8%] w-[330px] h-[330px] rounded-full bg-purple-700/15 dark:bg-purple-900/15 blur-[120px] animate-glow-pulse" />
          {/* Nebula 2 */}
          <div className="absolute top-[30%] right-[5%] w-[400px] h-[400px] rounded-full bg-indigo-500/10 dark:bg-indigo-900/10 blur-[130px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
          
          {/* Floating Cybernetic Particles */}
          <div className="absolute top-[18%] left-[25%] -translate-y-1/2 w-3 h-3 rounded-full bg-purple-500/25 blur-sm animate-float-slow" />
          <div className="absolute top-[45%] right-[25%] w-4 h-4 rounded-full bg-indigo-400/25 blur-xs animate-float-medium" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-[70%] left-[50%] w-2 h-2 rounded-full bg-pink-500/30 blur-xs animate-float-slow" style={{ animationDelay: '3s' }} />
        </div>

        {/* HERO HERO SECTION */}
        <section id="hero" className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 pt-10 md:pt-20 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* LEFT COLUMN: HERO HEADINGS */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 select-none"
            >
              <Sparkles size={13} className="text-purple-600 dark:text-purple-400" />
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-purple-600 dark:text-purple-400">
                Premium Branding Portfolio
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[1.08] tracking-tight text-neutral-900 dark:text-white"
            >
              Designing <span className="bg-gradient-to-r from-purple-600 via-indigo-505 to-fuchsia-500 bg-clip-text text-transparent dark:from-purple-400 dark:via-fuchsia-300 dark:to-indigo-300">Modern Websites</span> That Convert Visitors Into Clients
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-xl leading-relaxed"
            >
              Hi, I'm <strong className="text-purple-600 dark:text-purple-400 font-semibold">{PERSONAL_INFO.name}</strong>. {PERSONAL_INFO.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <Link
                to="/skills"
                className="px-8 py-4 rounded-xl font-medium tracking-wide text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-lg hover:shadow-purple-700/20 transition-all text-center flex items-center justify-center gap-2 group"
              >
                View Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className={`px-8 py-4 rounded-xl font-medium tracking-wide border transition-all text-center flex items-center justify-center gap-2 bg-transparent ${
                  theme === 'dark'
                    ? 'border-purple-800/40 text-purple-300 hover:bg-purple-950/20 hover:border-purple-600'
                    : 'border-purple-200 text-purple-700 hover:bg-purple-50/50 hover:border-purple-300'
                }`}
              >
                Hire Me
              </Link>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: CYBERPUNK DECORATIVE IMAGE AND ELEMENT */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/10 to-indigo-600/10 dark:from-purple-500/20 dark:to-transparent rounded-3xl blur-2xl -z-10" />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className={`relative rounded-3xl p-3 border overflow-hidden shadow-2xl ${
                theme === 'dark'
                  ? 'bg-purple-950/10 border-purple-900/30'
                  : 'bg-white border-purple-100/60'
              }`}
            >
              {/* Glass Header details */}
              <div className="flex items-center justify-between px-3 py-2 mb-2 border-b border-purple-200/50 dark:border-purple-950/40 text-[10px] font-mono tracking-widest uppercase text-purple-500 dark:text-purple-400">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  ORBITAL ACTIVE // 2026
                </span>
                <span>MESH_094F</span>
              </div>

              {/* Generated Hero Artwork */}
              <img
                src="/src/assets/images/hero_artwork_1781176568095.png"
                alt="Umesh Besta Creative Artwork"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover rounded-xl select-none"
              />

              {/* Overlay Glass Card */}
              <div className="absolute -bottom-6 -left-6 sm:bottom-6 sm:-left-6 glass-panel-dark p-4 rounded-2xl border border-purple-500/20 shadow-xl max-w-[210px] space-y-2 text-left hidden sm:block animate-float-medium">
                <div className="flex items-center gap-1 text-purple-400">
                  <Sparkles size={14} />
                  <span className="text-[10px] font-mono tracking-wider uppercase font-extrabold">Conversion Pro</span>
                </div>
                <p className="text-xs text-white leading-relaxed font-sans">
                  "UX flow tailored to trigger premium agency bookings."
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* STATS STRIP / MARGIN SPLIT */}
        <section id="stats" className="relative z-20 py-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-2xl border ${
            theme === 'dark'
              ? 'bg-[#090214]/65 border-purple-950/50'
              : 'bg-white border-purple-100 shadow-md'
          }`}>
            {STATS.map((stat, i) => (
              <div key={i} className="text-center space-y-1">
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-purple-600 dark:text-purple-300">
                  {stat.value}
                </h3>
                <p className="text-xs font-mono tracking-wider text-zinc-500 dark:text-purple-200/55 uppercase font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT PREVIEW SECTION */}
        <section id="about-preview" className="relative z-10 py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Profile image Column */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative">
                {/* Glowing Aura Ring */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-purple-600 to-fuchsia-500 rounded-3xl opacity-35 dark:opacity-60 blur-md animate-glow-pulse" />
                
                {/* Image panel Container */}
                <div className={`relative rounded-3xl p-1.5 border overflow-hidden ${
                  theme === 'dark' ? 'bg-[#090214] border-purple-950/60' : 'bg-white border-purple-100'
                }`}>
                  <img
                    src="/src/assets/images/umesh_user_profile_1781177761734.png"
                    alt="Umesh Besta Headshot portrait"
                    referrerPolicy="no-referrer"
                    className="w-[330px] h-[330px] rounded-2xl object-cover hover:scale-105 duration-500 transition-transform select-none"
                  />
                </div>

                {/* Micro floating capsule */}
                <div className="absolute -top-3 -right-3 glass-panel-dark px-3 py-1.5 rounded-full border border-purple-500/20 flex items-center gap-1.5 shadow-lg select-none">
                  <CheckCircle2 size={12} className="text-purple-400" />
                  <span className="text-[9px] font-mono font-bold tracking-wider text-white uppercase">6+ YRS ARTISTRY</span>
                </div>
              </div>
            </div>

            {/* Core philosophy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                <span className="w-2 h-[1px] bg-purple-500" />
                Artistic DNA & Philosophy
              </div>

              <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white tracking-tight leading-tight">
                Crafting High-Conversion Portals, Not Just Templates
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                {PERSONAL_INFO.philosophy}
              </p>

              <blockquote className={`p-5 rounded-xl border-l-[3px] border-purple-500 space-y-2 relative overflow-hidden ${
                theme === 'dark' ? 'bg-purple-950/20 border-purple-950/40' : 'bg-purple-50/20 border-purple-100'
              }`}>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 italic font-medium leading-relaxed font-sans">
                  "Every digital asset must satisfy three tiers concurrently: prompt high-paying attention, build iron-clad corporate brand credibility, and secure effortless navigation."
                </p>
                <cite className="block text-[11px] font-mono uppercase tracking-wider text-purple-600 dark:text-purple-400 font-bold">
                  — Umesh Besta
                </cite>
              </blockquote>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 group text-sm font-mono tracking-wider font-extrabold uppercase text-purple-600 dark:text-purple-400 hover:text-black dark:hover:text-white transition-colors"
                >
                  Explore Personal Story
                  <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED PORTFOLIO PROJECTS SHOWCASE */}
        <section id="portfolio-preview" className="relative z-10 py-16 border-t border-purple-200/5 dark:border-purple-950/25">
          <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 text-left">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                  <span className="w-2 h-[1px] bg-purple-500" />
                  Premium Showcases
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white tracking-tight">
                  Creative Web Deployments
                </h2>
              </div>
              <Link
                to="/skills"
                className="group flex items-center gap-2 text-sm font-mono font-bold tracking-wider uppercase text-purple-600 dark:text-purple-400 hover:text-black dark:hover:text-white transition-colors border-b border-purple-500/20 pb-1"
              >
                All Digital Designs
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col h-full bg-gradient-to-b ${
                    theme === 'dark'
                      ? 'bg-[#0a051b]/45 border-purple-950/60 hover:border-purple-600/50 hover:shadow-[0_10px_30px_rgba(168,85,247,0.06)]'
                      : 'bg-white border-purple-100 shadow-sm hover:border-purple-300 hover:shadow-lg'
                  }`}
                >
                  {/* Image wrapper */}
                  <div className="relative overflow-hidden aspect-[16/10] bg-zinc-900 border-b border-purple-200/10">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 select-none"
                    />
                    {project.metrics && (
                      <div className="absolute top-4 left-4 glass-panel-dark px-2.5 py-1 rounded text-[10px] font-mono uppercase font-black text-white border border-purple-500/25">
                        {project.metrics}
                      </div>
                    )}
                  </div>

                  {/* Body stats */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-purple-600 dark:text-purple-400">
                        {project.category}
                      </span>
                      <h3 className="font-display font-bold text-xl text-zinc-900 dark:text-zinc-50 group-hover:text-purple-500 dark:group-hover:text-purple-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>

                    {/* Footer tag capsule */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                              theme === 'dark'
                                ? 'bg-purple-950/40 text-purple-300 border border-purple-900/30'
                                : 'bg-purple-50 text-purple-600 border border-purple-100'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-purple-200/10 dark:border-purple-950/40">
                        <Link
                          to="/contact"
                          className="flex items-center justify-between text-xs font-mono font-bold uppercase text-purple-600 dark:text-purple-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors"
                        >
                          Request Design Like This
                          <ArrowRight size={12} className="group-hover:translate-x-1.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS PREVIEW SECTION */}
        <section id="skills-preview" className="relative z-10 py-24 max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            
            {/* Left Column Text */}
            <div className="lg:col-span-4 space-y-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                <span className="w-2 h-[1px] bg-purple-500" />
                Modern Service Rails
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 dark:text-white tracking-tight leading-tight">
                Aesthetic Mastery Optimized for High ROI
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                Each interface node is designed to establish instantly clear client trust. 
                I deliver cohesive systems using modern design engineering.
              </p>
              <div>
                <Link
                  to="/skills"
                  className="px-6 py-3 rounded-lg font-mono text-xs font-extrabold tracking-wider uppercase text-white bg-purple-600 hover:bg-purple-500 transition-colors text-center inline-block"
                >
                  Analyze Skill Progress
                </Link>
              </div>
            </div>

            {/* Right Column Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PREVIEW_SKILL_CARDS.map((card, i) => {
                const Icon = card.icon;
                return (
                  <div
                    key={i}
                    className={`p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${
                      theme === 'dark'
                        ? 'bg-[#090214]/65 border-purple-950/60 hover:bg-purple-950/20 hover:border-purple-600/40'
                        : 'bg-white border-purple-100 hover:border-purple-300 shadow-sm'
                    }`}
                  >
                    {/* Tiny neon corner glow inside card */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/5 rounded-full blur-xl pointer-events-none group-hover:scale-150 transition-transform" />
                    
                    <div className="space-y-4">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform duration-300">
                        <Icon size={18} />
                      </div>

                      <h3 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-50">
                        {card.name}
                      </h3>
                      
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FUTURISTIC PREMIUM CTA BANNER SECTION */}
        <section id="cta" className="relative z-10 py-16 max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 text-center border border-purple-600/20 shadow-2xl bg-slate-950">
            {/* Background Image / Render overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,12,112,0.35),transparent_80%)] z-0" />
            <div className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("https://picsum.photos/seed/nebula/1200/500")' }} />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-[10px] font-mono tracking-widest uppercase font-bold">
                <Sparkles size={11} className="text-purple-400 animate-spin" style={{ animationDuration: '3s' }} />
                PARTNER WITH AN EXPERT
              </span>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
                Let's Build Something Extraordinary Together
              </h2>

              <p className="text-xs sm:text-sm text-purple-200/70 leading-relaxed font-sans max-w-lg mx-auto">
                Ready to secure an industry-leading position? Describe your project parameters now and obtain a custom tactical user experience blueprints audit within 24 hours.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-mono text-xs font-extrabold tracking-widest uppercase bg-white hover:bg-neutral-100 text-purple-950 transition-transform active:scale-95 shadow-lg flex items-center justify-center gap-2 group"
                >
                  Initialize Project
                  <ArrowRight size={14} className="text-purple-800 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-mono text-xs font-semibold tracking-wider text-purple-200 border border-purple-700/40 hover:bg-purple-900/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Mail size={14} />
                  Direct Email
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  );
}
