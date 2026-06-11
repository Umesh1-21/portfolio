import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Collapse menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Skills', path: '/skills' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav
      id="main-navigation"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'py-4 shadow-lg backdrop-blur-md ' + 
            (theme === 'dark' ? 'bg-[#090214]/85 border-b border-purple-950/40' : 'bg-[#faf8fd]/85 border-b border-purple-100/60')
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden bg-purple-600 transition-transform duration-300 group-hover:scale-110">
            <span className="text-white font-mono font-bold text-lg select-none">U</span>
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-800 to-indigo-500 mix-blend-multiply opacity-80" />
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-lg md:text-xl text-zinc-900 dark:text-zinc-50 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
              Umesh Besta
            </span>
            <span className="text-[10px] font-mono tracking-widest uppercase text-purple-600 dark:text-purple-400 font-bold">
              Digital Designer
            </span>
          </div>
        </Link>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <li key={item.path} className="relative">
                  <Link
                    to={item.path}
                    className={`font-sans text-sm font-medium tracking-wide transition-colors py-2 block ${
                      active
                        ? 'text-purple-600 dark:text-purple-400'
                        : 'text-zinc-600 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-purple-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="h-5 w-[1px] bg-zinc-300 dark:bg-purple-950/60" />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            id="theme-toggler-btn"
            className={`p-2 rounded-lg transition-all border duration-300 ${
              theme === 'dark'
                ? 'bg-purple-950/30 border-purple-800/40 text-purple-300 hover:bg-purple-900/40 hover:text-purple-200'
                : 'bg-white border-purple-100 text-purple-600 shadow-sm hover:border-purple-200 hover:bg-purple-50/50'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} className="animate-pulse" /> : <Moon size={18} />}
          </button>

          {/* CTA Button */}
          <Link
            to="/contact"
            className="relative px-5 py-2.5 rounded-lg text-sm font-medium tracking-wide overflow-hidden group transition-all"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 group-hover:from-purple-500 group-hover:to-indigo-500 transition-all duration-300" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-30 blur-md bg-white transition-opacity" />
            <span className="relative flex items-center gap-1.5 text-white">
              Hire Me
              <Sparkles size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </Link>
        </div>

        {/* Mobile Navbar Elements */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-lg transition-all duration-300 border ${
              theme === 'dark'
                ? 'bg-purple-950/30 border-purple-800/40 text-purple-300'
                : 'bg-white border-purple-100 text-purple-600 shadow-sm'
            }`}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-lg border transition-colors ${
              theme === 'dark'
                ? 'bg-purple-950/20 border-purple-800/30 text-purple-200'
                : 'bg-white border-purple-100 text-neutral-800 shadow-sm'
            }`}
            aria-label="Menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden border-b overflow-hidden ${
              theme === 'dark'
                ? 'bg-[#0b051b]/95 border-purple-950/60'
                : 'bg-[#faf8fd]/95 border-purple-100'
            }`}
          >
            <div className="px-4 py-6 space-y-4 max-w-lg mx-auto">
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={`text-base font-medium px-4 py-3 rounded-lg block transition-colors ${
                          active
                            ? 'bg-purple-600/15 text-purple-600 dark:text-purple-400 font-bold'
                            : 'text-zinc-600 dark:text-zinc-300 hover:bg-purple-500/5 hover:text-purple-600 dark:hover:text-purple-400'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-2">
                <Link
                  to="/contact"
                  className="w-full text-center block px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 font-medium text-white shadow-md active:scale-95 transition-transform"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
