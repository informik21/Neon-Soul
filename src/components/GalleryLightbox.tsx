/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GALLERY_PICTURES } from '../data';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const CATEGORIES = ['All', 'Lounge Interior', 'Special Drinks', 'Elite DJ Sets'];

export default function GalleryLightbox() {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const getLocalizedCategoryName = (cat: string) => {
    if (language === 'ru') {
      if (cat === 'All') return 'Все';
      if (cat === 'Lounge Interior') return 'Интерьер Лаунжа';
      if (cat === 'Special Drinks') return 'Особые Напитки';
      if (cat === 'Elite DJ Sets') return 'Элитные DJ-сеты';
    }
    if (language === 'am') {
      if (cat === 'All') return 'Բոլորը';
      if (cat === 'Lounge Interior') return 'Սրահի Ինտերիեր';
      if (cat === 'Special Drinks') return 'Հատուկ Ըմպելիքներ';
      if (cat === 'Elite DJ Sets') return 'Էլիտար DJ Սեթեր';
    }
    return cat;
  };

  const getLocalizedPicTitle = (pic: any) => {
    if (language === 'ru') {
      if (pic.id === 'g1') return 'Атмосферный зал';
      if (pic.id === 'g2') return 'Светящийся эликсир';
      if (pic.id === 'g3') return 'Пульт синтвейв ритмов';
      if (pic.id === 'g4') return 'Ритуал копчения';
      if (pic.id === 'g5') return 'Сияние неонового нектара';
      if (pic.id === 'g6') return 'Городской горизонт';
    }
    if (language === 'am') {
      if (pic.id === 'g1') return 'Մթնոլորտային Սրահ';
      if (pic.id === 'g2') return 'Փայլող Էլիքսիրի Սինթեզ';
      if (pic.id === 'g3') return 'Սինթվեյվի Ռիթմերի Վահանակ';
      if (pic.id === 'g4') return 'Ծխեցման Ծեսը';
      if (pic.id === 'g5') return 'Նեոնային Նեկտարի Փայլը';
      if (pic.id === 'g6') return 'Մետրոպոլիտենի Հորիզոնը';
    }
    return pic.title;
  };

  const getLocalizedPicDesc = (pic: any) => {
    if (language === 'ru') {
      if (pic.id === 'g1') return 'Главное святилище с высокоточными кибернетическими огнями и панелями.';
      if (pic.id === 'g2') return 'Прецизионный налив под интерактивными синими светодиодами.';
      if (pic.id === 'g3') return 'Уникальные звуковые пульты, бьющие в такт электронным битам.';
      if (pic.id === 'g4') return 'Фирменный бурбон, настоянный на ароматных вишневых поленьях.';
      if (pic.id === 'g5') return 'Фирменный коктейль "Neon Nectar" в естественном неоновом отражении.';
      if (pic.id === 'g6') return 'Панорамный вечерний горизонт сквозь наши умные стекла во всю стену.';
    }
    if (language === 'am') {
      if (pic.id === 'g1') return 'Գլխավոր սրահը՝ բարձր ճշգրտության կիբեռնետիկական լույսերով և նեոնային վահանակներով:';
      if (pic.id === 'g2') return 'Ճշգրիտ լցնում ինտերակտիվ կապույտ լուսադիոդների ներքո:';
      if (pic.id === 'g3') return 'Հատուկ հոլոգրաֆիկ վահանակներ, որոնք բաբախում են էլեկտրոնային բիթերի տակ:';
      if (pic.id === 'g4') return 'Յուրահատուկ բուրբոն՝ ծխեցված պրեմիում կեռասենու փայտով։';
      if (pic.id === 'g5') return 'Neon Nectar ֆիրմային կոկտեյլի բնական նեոնային արտացոլանքը:';
      if (pic.id === 'g6') return 'Գեղեցիկ գիշերային տեսարան մեր խելացի ապակիների միջով:';
    }
    return pic.desc;
  };

  const filteredPhotos = selectedCategory === 'All' 
    ? GALLERY_PICTURES 
    : GALLERY_PICTURES.filter(p => p.category === selectedCategory);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIdx === null) return;
    setActivePhotoIdx((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  };

  return (
    <div className="py-24 bg-zinc-950/40 relative border-t border-zinc-900" id="gallery">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-white tracking-wide">
            {t('gallery.title')}
          </h2>
          <p className="font-sans text-xs text-zinc-400 mt-2 font-light tracking-widest uppercase">
            {t('gallery.subtitle')}
          </p>
          <div className="w-16 h-[2.5px] bg-gradient-to-r from-neon-pink to-neon-cyan mx-auto mt-5"></div>
        </div>

        {/* Filter Navigation Pill Bar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActivePhotoIdx(null);
              }}
              className={`font-mono text-[10px] uppercase tracking-widest px-5 py-2.5 transition-all rounded-none border cursor-pointer ${
                selectedCategory === cat 
                  ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/5 shadow-[rgba(0,240,255,0.05)_0_0_10px]' 
                  : 'border-zinc-900 text-zinc-400 hover:border-zinc-800 hover:text-white'
              }`}
            >
              {getLocalizedCategoryName(cat)}
            </button>
          ))}
        </div>

        {/* Photogrid Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((pic, idx) => (
              <motion.div
                layout
                key={pic.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-zinc-950 border border-zinc-900 hover:border-zinc-800 aspect-video overflow-hidden cursor-zoom-in"
                onClick={() => setActivePhotoIdx(idx)}
              >
                {/* Image */}
                <img 
                  src={pic.url} 
                  alt={pic.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-[1.03]"
                />
                
                {/* Mask overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6">
                  <div className="flex justify-end">
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white bg-black/40">
                      <Maximize2 size={12} />
                    </div>
                  </div>
                  <div>
                    <span className="font-mono text-[8px] text-neon-pink uppercase tracking-widest block">{getLocalizedCategoryName(pic.category)}</span>
                    <h4 className="font-serif text-lg text-white mt-1">{getLocalizedPicTitle(pic)}</h4>
                    <p className="font-sans text-[11px] text-zinc-400 font-light mt-1 text-ellipsis overflow-hidden line-clamp-1">
                      {getLocalizedPicDesc(pic)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Immersive Modal */}
        <AnimatePresence>
          {activePhotoIdx !== null && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur"
              onClick={() => setActivePhotoIdx(null)}
            >
              <div className="absolute top-6 right-6 flex items-center gap-4 z-50">
                <span className="font-mono text-xs text-zinc-500">
                  {activePhotoIdx + 1} / {filteredPhotos.length}
                </span>
                <button 
                  onClick={() => setActivePhotoIdx(null)}
                  className="text-white hover:text-neon-pink border border-zinc-800 p-2 bg-zinc-900/45 rounded-none transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Navigation Left */}
              <button 
                onClick={handlePrev}
                className="absolute left-4 md:left-8 text-white hover:text-neon-cyan p-3 border border-zinc-800 bg-zinc-900/30 rounded-none transition-colors z-30 cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Interactive Frame Box Container */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="max-w-4xl w-full relative z-20"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Photo rendering inside full bleed */}
                <div className="aspect-video w-full bg-zinc-950 border border-zinc-800 flex justify-center items-center overflow-hidden">
                  <img 
                    src={filteredPhotos[activePhotoIdx].url} 
                    alt={filteredPhotos[activePhotoIdx].title}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                {/* Footnotes underneath */}
                <div className="bg-zinc-950/80 p-5 border-x border-b border-zinc-800 text-left">
                  <span className="font-mono text-[9px] text-[#ff4b91] uppercase tracking-widest block">
                    {getLocalizedCategoryName(filteredPhotos[activePhotoIdx].category)}
                  </span>
                  <h4 className="font-serif text-2xl text-white mt-1">
                    {getLocalizedPicTitle(filteredPhotos[activePhotoIdx])}
                  </h4>
                  <p className="font-sans text-sm text-zinc-400 font-light mt-2 leading-relaxed">
                    {getLocalizedPicDesc(filteredPhotos[activePhotoIdx])}
                  </p>
                </div>
              </motion.div>

              {/* Navigation Right */}
              <button 
                onClick={handleNext}
                className="absolute right-4 md:right-8 text-white hover:text-neon-cyan p-3 border border-zinc-800 bg-zinc-900/30 rounded-none transition-colors z-30 cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
