/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navigation from './components/Navigation';
import CocktailsLab from './components/CocktailsLab';
import EventsList from './components/EventsList';
import ReservationsForm from './components/ReservationsForm';
import GalleryLightbox from './components/GalleryLightbox';
import AdminPanel from './components/AdminPanel';
import { Compass } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t } = useLanguage();
  
  const handleScrollToBooking = () => {
    const element = document.getElementById('reservations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 font-sans antialiased overflow-x-hidden relative selection:bg-neon-pink selection:text-black">
      
      {/* Immersive Header Navigation */}
      <Navigation />

      {/* Cybernetic background smoke particles */}
      <div className="absolute inset-x-0 top-0 h-[100vh] bg-gradient-to-b from-transparent via-transparent to-[#050507] pointer-events-none z-10"></div>
      
      {/* HERO HERO SECTION (Matching design screenshot exactly) */}
      <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden">
        
        {/* Underflow image matching generated spirits bar */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/neon_soul_hero_1779745355464.png" 
            alt="Futuristic luxury spirits shelf background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-[1.01] brightness-[0.38] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-[#050507] opacity-90"></div>
          {/* Subtle slow motion fog gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/20 to-[#050507]/20"></div>
        </div>

        {/* Floating pink & cyan ambient light halos */}
        <div className="absolute top-[25%] left-1/4 w-[400px] h-[400px] bg-neon-pink/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[20%] right-1/4 w-[400px] h-[400px] bg-neon-cyan/5 rounded-full blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }}></div>

        {/* Main interactive Hero typography and overlay matching image */}
        <div className="relative z-20 max-w-4xl px-6 text-center space-y-8 select-none">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="space-y-4"
          >
            {/* Soft pink glow header title */}
            <h1 className="font-serif text-7xl md:text-8xl lg:text-[105px] text-white tracking-wide font-normal leading-none neon-text-pink">
              Neon Soul
            </h1>
            
            <p className="font-sans text-sm md:text-base font-light text-zinc-300 max-w-2xl mx-auto leading-relaxed tracking-wide pt-4">
              {t('hero.desc')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
            className="pt-6"
          >
            {/* Button matching the border-cyan cyber look precisely with light glow */}
            <button
              onClick={handleScrollToBooking}
              className="font-mono text-[10px] font-bold tracking-[0.2em] bg-transparent text-[#00f0ff] border border-[#00f0ff]/60 px-9 py-4 transition-all hover:bg-[#00f0ff]/10 hover:border-[#00f0ff] uppercase shadow-[0_0_20px_rgba(0,240,255,0.15)] hover:shadow-[0_0_25px_rgba(0,240,255,0.35)] active:scale-[0.98]"
            >
              {t('nav.bookTable')}
            </button>
          </motion.div>

        </div>

        {/* Scroll helper anchor bar */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2">
          <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-[0.3em]">{t('descend')}</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-zinc-700 to-transparent"></div>
        </div>
      </div>

      {/* COMPONENT MODULES IN COLLOQUIAL SEQUENCE */}
      
      {/* 1. Mixology & Molecular Lab */}
      <section className="relative z-20 overflow-hidden bg-gradient-to-b from-[#050507] via-zinc-950 to-[#050507]">
        <CocktailsLab />
      </section>

      {/* 2. After Dark Section (DJ list) */}
      <section className="relative z-20 overflow-hidden bg-[#050507]">
        <EventsList />
      </section>

      {/* 3. Seating Terminal Section */}
      <section className="relative z-20 overflow-hidden bg-zinc-950/20">
        <ReservationsForm />
      </section>

      {/* 4. Immersive Gallery Section */}
      <section className="relative z-20 overflow-hidden bg-[#050507]">
        <GalleryLightbox />
      </section>

      {/* 5. Cybernetic Admin Panel System Core */}
      <section className="relative z-20 overflow-hidden bg-zinc-950/40">
        <AdminPanel />
      </section>

      {/* EXTRA STYLISH HUD ELEMENTS (ANTI-AI-SLOP REMARK: Only real functional help triggers) */}
      <div className="fixed bottom-6 right-6 z-35 flex flex-col gap-2.5">
        <a 
          href="#reservations" 
          className="w-10 h-10 rounded-full bg-zinc-950/90 border border-zinc-800 hover:border-neon-cyan text-zinc-400 hover:text-white flex items-center justify-center transition-colors shadow-lg group backdrop-blur"
          title="Booking Terminal Status"
        >
          <Compass size={16} className="group-hover:rotate-45 transition-transform" />
        </a>
      </div>

      {/* FOOTER AREA (Matching design screenshot exactly in visual columns) */}
      <footer className="relative z-20 bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-500">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            
            {/* Left Wing description */}
            <div className="space-y-3">
              <h4 className="font-serif text-2xl text-zinc-200">Neon Soul</h4>
              <p className="font-sans text-xs text-zinc-500 max-w-sm font-light">
                {t('footer.crafted')}
              </p>
            </div>

            {/* Right Wing link arrays precisely mapped block */}
            <div className="grid grid-cols-2 gap-x-16 gap-y-4">
              <div className="space-y-2 text-left">
                <a href="#mixology" className="font-mono text-[10px] text-zinc-500 hover:text-white uppercase tracking-wider block transition-colors">{t('footer.privacy')}</a>
                <a href="#events" className="font-mono text-[10px] text-zinc-500 hover:text-white uppercase tracking-wider block transition-colors">{t('footer.terms')}</a>
              </div>
              <div className="space-y-2 text-left">
                <a href="#reservations" className="font-mono text-[10px] text-zinc-500 hover:text-white uppercase tracking-wider block transition-colors">{t('footer.contact')}</a>
                <a href="#gallery" className="font-mono text-[10px] text-zinc-500 hover:text-white uppercase tracking-wider block transition-colors">{t('footer.press')}</a>
              </div>
            </div>

          </div>

          {/* Core watermark copyright */}
          <div className="border-t border-zinc-900/40 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
            <span className="font-mono text-[9px] text-zinc-600 uppercase tracking-widest">
              {t('footer.rights')}
            </span>
            <span className="font-mono text-[8px] text-zinc-700 uppercase tracking-widest">
              {t('footer.shuttleGrid')}
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
