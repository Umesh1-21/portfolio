import { Link } from 'react-router-dom';
import { Mail, Linkedin, Github, MessageSquare, ArrowUp, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import { useTheme } from './ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className={`border-t relative overflow-hidden transition-colors duration-500 ${
        theme === 'dark'
          ? 'bg-[#05010e] border-purple-950/40 text-zinc-300'
          : 'bg-[#f6f2fb] border-purple-100 text-zinc-600'
      }`}
    >
      {/* Background visual orbit flare */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-purple-900/10 dark:bg-purple-950/20 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand/Pitch */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center">
                <span className="text-white font-mono font-black text-sm">UB</span>
              </div>
              <span className="font-display font-bold tracking-tight text-xl text-zinc-900 dark:text-zinc-50">
                Umesh Besta
              </span>
            </div>
            <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans">
              Professional Web Designer crafting high-tier futuristic aesthetic interfaces. 
              Converting attention into compound customer metrics and enterprise client relationships.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 duration-300 bg-white dark:bg-purple-950/15 border-purple-100 dark:border-purple-900/30 text-purple-600 dark:text-purple-400 hover:border-purple-300 dark:hover:border-purple-600"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 duration-300 bg-white dark:bg-purple-950/15 border-purple-100 dark:border-purple-900/30 text-purple-600 dark:text-purple-400 hover:border-purple-300 dark:hover:border-purple-600"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 duration-300 bg-white dark:bg-purple-950/15 border-purple-100 dark:border-purple-900/30 text-purple-600 dark:text-purple-400 hover:border-purple-300 dark:hover:border-purple-600"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center border transition-all hover:scale-105 duration-300 bg-white dark:bg-purple-950/15 border-purple-100 dark:border-purple-900/30 text-purple-600 dark:text-purple-400 hover:border-purple-300 dark:hover:border-purple-600"
                aria-label="WhatsApp"
              >
                <MessageSquare size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link to="/" className="text-zinc-500 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Home Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-zinc-500 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Design Journey
                </Link>
              </li>
              <li>
                <Link to="/skills" className="text-zinc-500 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Technical Stack
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-zinc-500 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                  Book Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Focus */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-xs tracking-widest uppercase text-pruple-600 dark:text-purple-400 font-bold">
              Focus Area
            </h3>
            <ul className="space-y-2 text-sm text-zinc-500 dark:text-zinc-400 font-mono">
              <li className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-purple-500 shrink-0" />
                Conversion Driven UX
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-purple-500 shrink-0" />
                Minimalist Splendour
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-purple-500 shrink-0" />
                Interactive React Systems
              </li>
              <li className="flex items-center gap-1.5">
                <Sparkles size={12} className="text-purple-500 shrink-0" />
                Figma Design Systems
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="border-t border-purple-200/10 dark:border-purple-950/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-xs text-zinc-400 select-none">
            &copy; {new Date().getFullYear()} Umesh Besta. All Rights Reserved. Crafted with React, Tailwind, and Motion.
          </p>
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-2 group text-xs font-mono tracking-wider uppercase text-purple-600 dark:text-purple-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
          >
            Back To Orbit
            <div className="p-1 rounded bg-purple-500/10 group-hover:-translate-y-0.5 transition-transform">
              <ArrowUp size={12} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
