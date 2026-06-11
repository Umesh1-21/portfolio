import { useState } from 'react';
import { 
  Palette, Laptop, Compass, Workflow, Maximize2, 
  Code2, Cpu, Layers, Zap, PenTool, Component, 
  Feather, Terminal, GitBranch, CpuIcon, Check, Star, HelpCircle 
} from 'lucide-react';
import { useTheme } from '../components/ThemeContext';
import { SKILLS_DATA } from '../data';
import PageTransition from '../components/PageTransition';
import { motion, AnimatePresence } from 'motion/react';

// Dynamic Icon Mapper strictly resolving safe import strings to components
const iconMap: Record<string, any> = {
  Palette, Laptop, Compass, Workflow, Maximize2, 
  Code2, Cpu, Layers, Zap, PenTool, Component, 
  Feather, Terminal, GitBranch
};

const CATEGORIES = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'design', label: 'Design Skills' },
  { id: 'frontend', label: 'Frontend Skills' },
  { id: 'tools', label: 'Tools & Ecosystem' }
];

// Highlight Core focus indicators
const CORE_FOCUS_POINTS = [
  { name: 'Interactive Figma Sprints', value: '98%', desc: 'Highly automated token-based library construction.', rating: 'S-Tier Master' },
  { name: 'Aesthetic Conversion Sprints', value: '96%', desc: 'Structuring frictionless user journey layouts.', rating: 'High ROI Expert' },
  { name: 'Sleek React Compiling', value: '95%', desc: 'Developing clean responsive component flows.', rating: 'Creative Developer' }
];

export default function Skills() {
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<'all' | 'design' | 'frontend' | 'tools'>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills = SKILLS_DATA.filter(skill => {
    if (activeCategory === 'all') return true;
    return skill.category === activeCategory;
  });

  return (
    <PageTransition>
      <div className="relative min-h-screen pt-28 pb-20 overflow-x-hidden">
        
        {/* Ambient Orbitals */}
        <div className="absolute top-[20%] right-[3%] w-[400px] h-[400px] rounded-full bg-purple-900/10 dark:bg-purple-950/15 blur-[120px] pointer-events-none select-none z-0" />
        <div className="absolute top-[50%] left-[2%] w-[350px] h-[350px] rounded-full bg-indigo-900/10 dark:bg-indigo-950/10 blur-[130px] pointer-events-none select-none z-0" />

        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-20 relative z-10">
          
          {/* HEADER HEADER */}
          <div className="text-left space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
              <span className="w-2 h-[1px] bg-purple-500" />
              CAPABILITY SUITE
            </div>
            <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-zinc-900 dark:text-white tracking-tight leading-none">
              Aesthetic Mastery & <br />
              <span className="bg-gradient-to-r from-purple-600 to-indigo-500 bg-clip-text text-transparent dark:from-purple-400 dark:to-indigo-300">Technical Rigor</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl font-sans">
              Deploying a pristine combination of visual art software, conversion science, and fast rendering codebases to build award-winning personal brand portfolios.
            </p>
          </div>

          {/* CIRCULAR SKILLS INTERACTIVE COCKPIT SECTION */}
          <section id="circular-cockpit" className="space-y-6">
            <h2 className="font-display font-bold text-xl text-zinc-900 dark:text-white text-left font-mono tracking-wider uppercase">
              // Core Design Focus Indicators
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {CORE_FOCUS_POINTS.map((focus, i) => (
                <div
                  key={i}
                  className={`p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${
                    theme === 'dark'
                      ? 'bg-[#090214]/65 border-purple-950/60 hover:bg-purple-950/20'
                      : 'bg-white border-purple-100 shadow-sm hover:border-purple-200'
                  }`}
                >
                  {/* Subtle pulsing accent */}
                  <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-purple-500 animate-ping" />

                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                      <Star size={18} className="animate-pulse" />
                    </div>
                    <span className="font-mono text-3xl font-extrabold text-neutral-900 dark:text-white bg-clip-text">
                      {focus.value}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-zinc-950 dark:text-zinc-50 text-base">
                      {focus.name}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {focus.desc}
                    </p>
                  </div>

                  {/* Level gauge category */}
                  <div className="mt-4 pt-3 border-t border-purple-200/5 dark:border-purple-950/20 flex items-center justify-between">
                    <span className="text-[10px] font-mono tracking-widest text-purple-600 dark:text-purple-400 font-black">
                      ROLE_RANK: {focus.rating}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">100% verified</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* MAIN SKILLS FILTERABLE BOARD */}
          <section id="skills-filterable-board" className="space-y-10 border-t border-purple-200/5 dark:border-purple-950/25 pt-16">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                  // CAPABILITY BREAKDOWN
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-white">
                  Technical Progress Indicators
                </h2>
              </div>

              {/* FILTER TABS */}
              <div className="flex flex-wrap gap-2 p-1.5 rounded-xl border border-purple-200/5 dark:border-purple-950/30 bg-purple-500/5 max-w-max">
                {CATEGORIES.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveCategory(tab.id as any)}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                      activeCategory === tab.id
                        ? 'bg-purple-600 text-white shadow-md'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* SKILLS CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => {
                  const SkillIcon = iconMap[skill.iconName] || Palette;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      key={skill.name}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`p-6 rounded-2xl border transition-all duration-300 relative group overflow-hidden ${
                        theme === 'dark'
                          ? 'bg-[#090214]/65 border-purple-950/50 hover:bg-purple-950/20 hover:border-purple-600/30'
                          : 'bg-white border-purple-100 hover:border-purple-300 shadow-sm'
                      }`}
                    >
                      {/* Interactive internal progress fill glow when cards are hovered */}
                      <div 
                        className="absolute bottom-0 left-0 h-[3px] transition-all duration-500 bg-purple-500" 
                        style={{ 
                          width: hoveredSkill === skill.name ? `${skill.percentage}%` : '8px',
                          backgroundColor: skill.color 
                        }} 
                      />

                      <div className="space-y-4">
                        {/* Title Row */}
                        <div className="flex items-center justify-between">
                          <div 
                            className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105 duration-350"
                            style={{ backgroundColor: `${skill.color}15`, color: skill.color }}
                          >
                            <SkillIcon size={18} />
                          </div>
                          
                          <span className="font-mono text-sm font-black text-zinc-900 dark:text-white">
                            {skill.percentage}%
                          </span>
                        </div>

                        {/* Text */}
                        <div className="space-y-1">
                          <h3 className="font-display font-extrabold text-base text-zinc-950 dark:text-zinc-50">
                            {skill.name}
                          </h3>
                          <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-400 block pb-1">
                            CATEGORY: {skill.category}
                          </span>
                        </div>

                        {/* Progress bar container */}
                        <div className="w-full h-[6px] rounded-full bg-neutral-200 dark:bg-purple-950/30 overflow-hidden relative">
                          <div 
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{ 
                              width: `${skill.percentage}%`,
                              backgroundColor: skill.color,
                              boxShadow: `0 0 10px ${skill.color}50`
                            }} 
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </section>

          {/* TECHNOLOGY ICON STACK GLOWING DISPLAY */}
          <section id="frameworks-stack" className="space-y-10 border-t border-purple-200/5 dark:border-purple-950/25 pt-16">
            <div className="text-left space-y-3 max-w-xl">
              <span className="text-xs font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
                // SYSTEMIC ECOSYSTEM
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-zinc-900 dark:text-white">
                Modern Technology Stack
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
                A professional, pixel-perfect design system requires modern orchestration. I write high-performance markup and clean modular scripts.
              </p>
            </div>

            {/* Glowing technology stack blocks */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
              {[
                { name: 'Figma DevMode', spec: 'Design Token Engine', color: '#f43f5e' },
                { name: 'React 19', spec: 'Dynamic Frontend', color: '#60a5fa' },
                { name: 'Vite Native', spec: 'Instant Compilation', color: '#a855f7' },
                { name: 'Tailwind CSS', spec: 'Design Utilities', color: '#06b6d4' },
                { name: 'Node.js', spec: 'Modern Tooling Paths', color: '#10b981' },
                { name: 'Esbuild Bundler', spec: 'Speed Orchestration', color: '#f59e0b' }
              ].map((tech, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border relative overflow-hidden group transition-all duration-300 ${
                    theme === 'dark' ? 'bg-[#0a0418] border-purple-950/60 hover:bg-purple-950/20' : 'bg-white border-purple-100 shadow-xs'
                  }`}
                >
                  {/* Glowing subtle tooltip accent */}
                  <div className="absolute top-0 left-0 w-full h-[2px] transition-transform duration-300 scale-x-0 group-hover:scale-x-100" style={{ backgroundColor: tech.color }} />
                  
                  <div className="space-y-1">
                    <h4 className="font-display font-extrabold text-sm text-zinc-900 dark:text-white">
                      {tech.name}
                    </h4>
                    <p className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">
                      {tech.spec}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </PageTransition>
  );
}
