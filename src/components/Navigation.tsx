/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage, LanguageType } from '../context/LanguageContext';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navLinks = [
    { label: t('nav.mixology'), target: 'mixology' },
    { label: t('nav.events'), target: 'events' },
    { label: t('nav.reservations'), target: 'reservations' },
    { label: t('nav.gallery'), target: 'gallery' },
    { label: t('nav.admin'), target: 'admin-panel' }
  ];

  const langs: { code: LanguageType; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'am', label: 'AM' }
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
        scrolled 
          ? 'bg-zinc-950/95 backdrop-blur border-zinc-900 py-4 shadow-xl' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between">
        
        {/* Logo matching exact text case and font */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="cursor-pointer group flex items-baseline gap-1"
        >
          <span className="font-serif text-[26px] tracking-wide text-[#ff4b91] hover:text-white transition-colors duration-300">
            Neon Soul
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan opacity-80 animate-pulse"></span>
        </div>

        {/* Center Desktop Links precisely spaced and structured */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(link.target)}
              className="font-mono text-[10px] text-zinc-400 hover:text-white uppercase tracking-widest relative py-1 group transition-colors duration-300"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#ff4b91] transition-all duration-300 group-hover:w-full"></span>
            </button>
          ))}
        </div>

        {/* Right CTA Button & Language selector */}
        <div className="hidden md:flex items-center gap-6">
          {/* Language selection pill array */}
          <div className="flex items-center bg-zinc-900/60 border border-zinc-800 p-0.5">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`font-mono text-[9px] px-2.5 py-1.5 transition-all font-bold ${
                  language === l.code 
                    ? 'bg-[#ff4b91] text-black shadow-inner shadow-black/10' 
                    : 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-850'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => handleNavClick('reservations')}
            className="font-mono text-[10px] font-bold tracking-widest bg-[#ff4b91] hover:bg-opacity-95 text-black hover:scale-[1.02] active:scale-[0.98] transition-all px-6 py-3 rounded-none uppercase shadow-[0_0_15px_rgba(255,75,145,0.2)]"
          >
            {t('nav.bookNow')}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-4">
          <div className="flex items-center bg-zinc-900 border border-zinc-800 p-0.5 h-8">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => setLanguage(l.code)}
                className={`font-mono text-[9px] px-2 h-full transition-all font-semibold ${
                  language === l.code 
                    ? 'bg-[#ff4b91] text-black' 
                    : 'text-zinc-500'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white hover:text-[#ff4b91] transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>

      {/* Mobile drawer drop-down */}
      {mobileOpen && (
        <div className="md:hidden bg-zinc-950 border-b border-zinc-900 absolute top-full left-0 right-0 py-6 px-8 flex flex-col gap-5 text-left shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              onClick={() => handleNavClick(link.target)}
              className="font-mono text-xs text-zinc-400 hover:text-white uppercase tracking-widest text-left py-2 border-b border-zinc-900/40"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('reservations')}
            className="font-mono text-xs font-bold leading-normal bg-[#ff4b91] text-black w-full py-3.5 tracking-widest mt-2 uppercase text-center rounded-none"
          >
            {t('nav.bookNow')}
          </button>
        </div>
      )}
    </nav>
  );
}
