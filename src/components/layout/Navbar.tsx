import { motion } from 'motion/react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'الغرف', href: '#rooms' },
    { name: 'الخدمات', href: '#services' },
    { name: 'فيديوهات', href: '#videos' },
    { name: 'تواصل معنا', href: '#contact' },
  ];

  return (
    <nav className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[var(--color-theme-overlay)] backdrop-blur-md border-b border-[var(--color-theme-border)] shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="#" className="font-serif text-2xl font-bold text-brand-gold">
              فندق الأفق الملكي
            </a>
            
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors ml-2 hidden md:block">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5 text-brand-gold-dark" />}
            </button>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8 space-x-reverse">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-[var(--color-theme-text)] hover:text-brand-gold transition-colors font-medium text-sm lg:text-base flex items-center gap-2 group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="hidden md:block">
             <a href="#contact" className="gold-gradient px-6 py-2 text-black text-xs font-bold rounded-full hover:brightness-110 transition-all shadow-md hover:shadow-lg inline-block">
               احجز الآن
             </a>
          </div>
          <div className="-mr-2 flex md:hidden items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              {theme === 'dark' ? <Sun className="w-5 h-5 text-brand-gold" /> : <Moon className="w-5 h-5 text-brand-gold-dark" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[var(--color-theme-text)] hover:text-brand-gold focus:outline-none"
              aria-label="القائمة الرئيسية"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden bg-[var(--color-theme-bg)] border-b border-[var(--color-theme-border)]"
      >
        <div className="px-2 pt-2 pb-5 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-theme-text-muted)] hover:text-[var(--color-theme-text)]"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="block w-full text-center mt-4 gold-gradient text-black px-6 py-3 rounded-full transition-all font-bold" onClick={() => setIsOpen(false)}>
            احجز الآن
          </a>
        </div>
      </motion.div>
    </nav>
  );
}
