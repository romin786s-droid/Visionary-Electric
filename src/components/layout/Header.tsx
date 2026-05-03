import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="text-brand-red group-hover:text-brand-red-dark transition-colors">
              <Logo className="w-10 h-10 md:w-12 md:h-12" />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                "text-lg md:text-xl font-black tracking-tight leading-none",
                isScrolled || location.pathname !== '/' ? "text-slate-900" : "text-slate-900 lg:text-white"
              )}>
                VISIONARY ELECTRIC INC
              </span>
              <span className="text-[0.6rem] md:text-xs font-bold tracking-widest mt-1 text-brand-red uppercase">
                POWERING YOUR VISION WITH PRECISION
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={cn(
                  "text-sm font-bold uppercase tracking-wider transition-colors hover:text-brand-red",
                  location.pathname === link.path 
                    ? "text-brand-red" 
                    : (isScrolled || location.pathname !== '/' ? "text-slate-700" : "text-white/90")
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <a href="tel:778-302-0002" className="hidden xl:flex items-center gap-2 text-lg font-bold">
              <div className="bg-white text-brand-red p-2 rounded-full shadow-sm">
                <Phone size={18} className="fill-current" />
              </div>
              <span className={isScrolled || location.pathname !== '/' ? "text-slate-900" : "text-white"}>
                (778) 302- 0002
              </span>
            </a>
            
            <Button variant="primary" asChild>
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-900 bg-white/80 backdrop-blur"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white shadow-xl overflow-hidden"
          >
            <nav className="flex flex-col px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "block px-4 py-3 font-bold text-lg uppercase",
                    location.pathname === link.path ? "bg-slate-50 text-brand-red" : "text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-slate-100 flex flex-col gap-4">
                <a href="tel:778-302-0002" className="flex items-center justify-center gap-2 text-xl font-bold bg-slate-50 py-3">
                  <Phone size={20} className="text-brand-red fill-current" />
                  (778) 302- 0002
                </a>
                <Button variant="primary" className="w-full text-lg h-12" asChild>
                  <Link to="/contact">Get a Free Quote</Link>
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
