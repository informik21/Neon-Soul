/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { EVENTS } from '../data';
import { ClubEvent } from '../types';
import { Calendar, Clock, Ticket, X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function EventsList() {
  const { language, t } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);

  const getLocalizedEventTitle = (e: ClubEvent) => {
    if (language === 'ru') {
      if (e.id === 'evt-1') return 'Синтвейв Сессии';
      if (e.id === 'evt-2') return 'Неоновый Нуар';
      if (e.id === 'evt-3') return 'Кибер Лаунж Лайв';
    }
    if (language === 'am') {
      if (e.id === 'evt-1') return 'Սինթվեյվ Սեսիաներ';
      if (e.id === 'evt-2') return 'Նեոնային Նուար';
      if (e.id === 'evt-3') return 'Կիբեռ Լաունջ Լայվ';
    }
    return e.title;
  };

  const getLocalizedEventDate = (e: ClubEvent) => {
    if (language === 'ru') {
      if (e.id === 'evt-1') return 'ПТ, 24';
      if (e.id === 'evt-2') return 'СБ, 25';
      if (e.id === 'evt-3') return 'ЧТ, 30';
    }
    if (language === 'am') {
      if (e.id === 'evt-1') return 'ՈՒՐԲ, 24';
      if (e.id === 'evt-2') return 'ՇԲԹ, 25';
      if (e.id === 'evt-3') return 'ՀՆԳ, 30';
    }
    return e.date;
  };

  const getLocalizedEventDateLabel = (e: ClubEvent) => {
    if (language === 'ru') {
      if (e.id === 'evt-1') return 'Пятница, 24 Мая';
      if (e.id === 'evt-2') return 'Суббота, 25 Мая';
      if (e.id === 'evt-3') return 'Четверг, 30 Мая';
    }
    if (language === 'am') {
      if (e.id === 'evt-1') return 'Ուրբաթ, 24 Մայիսի';
      if (e.id === 'evt-2') return 'Շաբաթ, 25 Մայիսի';
      if (e.id === 'evt-3') return 'Հինգշաբթի, 30 Մայիսի';
    }
    return e.dateLabel;
  };

  const getLocalizedEventSub = (e: ClubEvent) => {
    if (language === 'ru') {
      if (e.id === 'evt-1') return 'Диджей Kaelin / С 22:00';
      if (e.id === 'evt-2') return 'Приглашенный Диджей / С 23:00';
      if (e.id === 'evt-3') return 'Живой звук и электро-фьюжн';
    }
    if (language === 'am') {
      if (e.id === 'evt-1') return 'Դիջեյ Kaelin / 22:00-ից';
      if (e.id === 'evt-2') return 'Հատուկ Հյուր Դիջեյ / 23:00-ից';
      if (e.id === 'evt-3') return 'Կենդանի և Էլեկտրոնային Ֆյուժն';
    }
    return e.sub;
  };

  const getLocalizedEventDesc = (e: ClubEvent) => {
    if (language === 'ru') {
      if (e.id === 'evt-1') return 'Темное, пульсирующее путешествие в миры синт-вейв лупов и ретро-футуристических басов. Полное погружение под аккомпанемент лазеров и глубокого звука.';
      if (e.id === 'evt-2') return 'Индустриальное техно встречается с высококлассной кибернетической эстетикой. Интерактивные фиолетовые напольные сетки и туннели лазерных проекций.';
      if (e.id === 'evt-3') return 'Камерные живые выступления, сочетающие аналоговые акустические инструменты (классическая виолончель, скрипка) с цифровыми звуковыми ландшафтами.';
    }
    if (language === 'am') {
      if (e.id === 'evt-1') return 'Մութ, բաբախող ճանապարհորդություն դեպի սինթեզատորի ռետրո-ֆուտուրիստական բասեր: Լիարժեք ընկղմում հոլոգրաֆիկ էֆեկտներով:';
      if (e.id === 'evt-2') return 'Ինդուստրիալ տեխնոն հանդիպում է կիբեռնետիկական գեղեցիկ էսթետիկային: Ինտերակտիվ լազերային պրոյեկցիաներ:';
      if (e.id === 'evt-3') return 'Կամերային կենդանի ելույթներ, որոնք համատեղում են անալոգային գործիքները թվային ձայնային լանդշաֆտների հետ:';
    }
    return e.description;
  };



  return (
    <div className="py-24 bg-zinc-950/20 text-white relative" id="events">
      {/* Decorative vertical divider line like high-fashion magazines */}
      <div className="absolute right-12 top-0 bottom-0 w-[1px] bg-zinc-900/40 hidden xl:block"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Massive Graphic (Exactly matching screenshot) */}
          <div className="lg:col-span-5 relative group">
            {/* Soft cyan halo behind the picture */}
            <div className="absolute -inset-1.5 bg-neon-cyan/10 rounded-none blur-xl group-hover:bg-neon-cyan/20 transition-all duration-700 pointer-events-none"></div>
            
            <div className="relative aspect-[4/5] overflow-hidden border border-zinc-900 shadow-2xl">
              <img 
                src="/src/assets/images/dj_after_dark_1779745429280.png" 
                alt="After Dark female DJ live performance"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
              
              {/* Overlay sticker for high-fidelity branding */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div>
                  <span className="font-mono text-[9px] tracking-widest text-zinc-500 uppercase block">{t('events.loungeAudio')}</span>
                  <p className="font-serif text-2xl text-white mt-1">Hologram Deck ST-2</p>
                </div>
                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Events Program Listing */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Header Area */}
            <div>
              <h2 className="font-serif text-5xl md:text-6xl text-white tracking-wide">
                {t('events.title')}
              </h2>
              <div className="w-20 h-[1.5px] bg-[#ff4b91] mt-4"></div>
            </div>

            {/* List Array - Precisely replicating text layouts from template screenshot */}
            <div className="divide-y divide-zinc-900">
              {EVENTS.map((evt) => (
                <div 
                  key={evt.id} 
                  className="py-8 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-baseline justify-between group cursor-pointer"
                  onClick={() => setSelectedEvent(evt)}
                  id={`event-item-${evt.id}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 md:gap-8 w-full font-sans">
                    {/* Date Block */}
                    <div className="font-mono text-xs font-semibold tracking-widest text-zinc-400 group-hover:text-neon-cyan transition-colors shrink-0 w-28 uppercase">
                      {getLocalizedEventDate(evt)}
                    </div>

                    {/* Meta details */}
                    <div className="space-y-1.5 flex-1">
                      <h3 className="font-serif text-xl sm:text-2xl text-zinc-100 group-hover:text-white group-hover:translate-x-1 duration-300 transition-all">
                        {getLocalizedEventTitle(evt)}
                      </h3>
                      <p className="font-mono text-[11px] text-zinc-500 tracking-wider">
                        {getLocalizedEventSub(evt)}
                      </p>
                    </div>
                  </div>

                  {/* Get VIP Pass Interactive trigger */}
                  <div className="mt-4 sm:mt-0 shrink-0">
                    <button className="font-mono text-[9px] uppercase tracking-widest border border-zinc-800 hover:border-neon-pink group-hover:bg-neon-pink/5 hover:text-neon-pink transition-all px-4 py-2 rounded-none">
                      {language === 'ru' ? 'ПОДРОБНЕЕ' : language === 'am' ? 'ԱՎԵԼԻՆ' : 'VIEW DETAILS'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Modal Terminal to handle Event Details */}
        <AnimatePresence>
          {selectedEvent && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md text-white">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-950 border border-zinc-800 max-w-lg w-full relative overflow-hidden text-left"
              >
                {/* Decorative scanning line animation */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-neon-cyan shadow-[0_0_8px_#00f0ff] animate-pulse"></div>
                
                <div className="p-8 space-y-6">
                  
                  {/* Close btn */}
                  <button 
                    onClick={() => {
                      setSelectedEvent(null);
                    }}
                    className="absolute top-6 right-6 text-zinc-500 hover:text-white font-mono text-xs uppercase border border-zinc-900 px-2.5 py-1 cursor-pointer"
                  >
                    {t('mixology.close')}
                  </button>

                  <div className="pt-2">
                    <span className="font-mono text-[9px] tracking-widest text-[#ff4b91] uppercase">{t('events.rsvpTerminal')}</span>
                    <h3 className="font-serif text-3xl text-white mt-1.5">{getLocalizedEventTitle(selectedEvent)}</h3>
                    <p className="font-sans text-xs text-zinc-400 mt-2 font-light leading-relaxed">
                      {getLocalizedEventDesc(selectedEvent)}
                    </p>
                  </div>

                  {/* Info details */}
                  <div className="grid grid-cols-2 gap-4 bg-zinc-900 p-4 border border-zinc-900">
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('events.date')}</span>
                      <span className="font-mono text-xs text-zinc-200 block font-semibold flex items-center gap-1.5">
                        <Calendar size={12} className="text-neon-cyan animate-pulse" />
                        {getLocalizedEventDateLabel(selectedEvent)}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('events.hours')}</span>
                      <span className="font-mono text-xs text-zinc-200 block font-semibold flex items-center gap-1.5">
                        <Clock size={12} className="text-neon-cyan" />
                        {selectedEvent.timeSlot}
                      </span>
                    </div>
                  </div>

                  {/* Chemical Lineup info details */}
                  <div className="space-y-2">
                    <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('events.guestLineup')}</span>
                    <div className="flex flex-wrap gap-2">
                      {selectedEvent.lineup.map((art, i) => (
                        <span key={i} className="text-[10px] font-mono border border-zinc-805 text-zinc-300 px-2.5 py-1 bg-zinc-900/40">
                          {art}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-zinc-900 pt-4 text-center">
                    <p className="font-mono text-[10px] text-zinc-400">
                      {language === 'ru' 
                        ? 'ВХОД ДЛЯ ВСЕХ НАШИХ ГОСТЕЙ С БРОНИРОВАНИЕМ СТОЛА - СВОБОДНЫЙ' 
                        : language === 'am' ? 'ՄՈՒՏՔԸ ՍՏԱՆԴԱՐՏ ԱՄՐԱԳՐՄԱՄԲ ՍԻՐՈՎ ԱՆՎՃԱՐ Է' : 'ADMITTANCE IS GRANTED TO ALL RESERVATION HOLDERS'}
                    </p>
                  </div>

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
