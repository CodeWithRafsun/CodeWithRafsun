import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';


const navLinks = [
  { href: '#about', label: 'About', id: 'about', num: '01' },
  { href: '#skills', label: 'Skills', id: 'skills', num: '02' },
  { href: '#projects', label: 'Work', id: 'projects', num: '03' },
  { href: '#platforms', label: 'Stack', id: 'platforms', num: '04' },
  { href: '#education', label: 'Path', id: 'education', num: '05' },
  { href: '#contact', label: 'Contact', id: 'contact', num: '06' },
];

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark: isDarkMode, toggle: toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navLinks.forEach((link) => {
      const el = document.getElementById(link.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActiveSection(link.id),
        { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);


  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/70 backdrop-blur-2xl border-b border-border/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-container">
        <div className="flex items-center justify-between h-20">
          {/* Brand mark */}
          <a href="#" className="group flex items-center gap-3">
            <div className="relative">
              <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center font-display text-primary-foreground text-base">
                M
              </div>
              <div className="absolute -inset-1 rounded-full bg-gradient-primary opacity-30 blur group-hover:opacity-60 transition-opacity" />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display italic text-2xl tracking-tight bg-gradient-primary bg-clip-text text-transparent">Rafsun</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mt-1">@codewithrafsun</span>
            </div>
          </a>

          {/* Desktop */}
          <ul className="hidden lg:flex items-center gap-1 p-1 rounded-full border border-border/60 bg-card/40 backdrop-blur-xl">
            {navLinks.map((link) => {
              const active = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 flex items-center gap-2 ${
                      active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="active-pill"
                        className="absolute inset-0 rounded-full bg-gradient-primary"
                        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      />
                    )}
                    <span className="relative font-mono text-[10px] opacity-60">{link.num}</span>
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-2">
            <motion.button
              onClick={toggleTheme}
              className="p-2.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-xl hover:border-primary/40 transition-all"
              aria-label="Toggle theme (auto-switches by US Eastern time)"
              title="Auto-switches by US Eastern time. Click to override."
              whileTap={{ scale: 0.9, rotate: 180 }}
            >

              {isDarkMode ? <Sun size={15} /> : <Moon size={15} />}
            </motion.button>

            <button
              onClick={() => window.dispatchEvent(new Event('open-hire-modal'))}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Hire Me
              <ArrowUpRight size={14} />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-full border border-border/60 bg-card/40 backdrop-blur-xl"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background/95 backdrop-blur-2xl border-t border-border/60"
          >
            <ul className="section-container py-6 space-y-1">
              {navLinks.map((link) => {
                const active = activeSection === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        active ? 'bg-gradient-primary text-primary-foreground' : 'text-foreground hover:bg-muted/40'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs opacity-60">{link.num}</span>
                        {link.label}
                      </span>
                      <ArrowUpRight size={16} className="opacity-60" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
