/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LOUNGE_ZONES } from '../data';
import { Reservation, LoungeZone } from '../types';
import { ShieldCheck, Trash2, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function ReservationsForm() {
  const { language, t } = useLanguage();
  const [name, setName] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>(LOUNGE_ZONES[0].id);
  const [prefilledDrink, setPrefilledDrink] = useState<string | null>(null);

  const [activeReservation, setActiveReservation] = useState<Reservation | null>(null);
  const [showZoneDetails, setShowZoneDetails] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  // Load existing reservation and custom drink preference
  useEffect(() => {
    const existing = localStorage.getItem('neon_soul_active_reservation');
    if (existing) {
      try {
        setActiveReservation(JSON.parse(existing));
      } catch (e) {
        console.error(e);
      }
    }

    // Check custom drink reference
    const preferredDrink = localStorage.getItem('neon_soul_preferred_drink');
    if (preferredDrink) {
      setPrefilledDrink(preferredDrink);
    }
  }, []);

  const getLocalizedZoneName = (z: LoungeZone) => {
    if (language === 'ru') {
      if (z.id === 'zone-counter') return 'Стойка Миксологии';
      if (z.id === 'zone-booth') return 'Кибер Кабинка Альфа';
      if (z.id === 'zone-hologram') return 'Голографическое Кольцо';
      if (z.id === 'zone-lounge') return 'Платформа Нео-Гравитации';
    }
    if (language === 'am') {
      if (z.id === 'zone-counter') return 'Մոլեկուլային Վաճառասեղան';
      if (z.id === 'zone-booth') return 'Կիբեռ-Խցիկ Ալֆա';
      if (z.id === 'zone-hologram') return 'Հոլոգրամի Օղակ';
      if (z.id === 'zone-lounge') return 'Նեո-Գրավիտացիոն Պլատֆորմ';
    }
    return z.name;
  };

  const getLocalizedZoneDesc = (z: LoungeZone) => {
    if (language === 'ru') {
      if (z.id === 'zone-counter') return 'Займите место у барной стойки. Наблюдайте молекулярный синтез вживую и общайтесь напрямую с барменами.';
      if (z.id === 'zone-booth') return 'Иммерсивные полукруглые кожаные диваны, окруженные приватными кольцами неона и контроллерами света.';
      if (z.id === 'zone-hologram') return 'Наше самое роскошное центральное посадочное место, расположенное рядом со световыми трехмерными голограммами.';
      if (z.id === 'zone-lounge') return 'Элегантные минималистичные парящие диваны с приватным панорамным видом на светящийся горизонт Нео-Токио.';
    }
    if (language === 'am') {
      if (z.id === 'zone-counter') return 'Բարձր աթոռներ անձամբ մոլեկուլային սինթեզին ականատես լինելու և մեր մասնագետների հետ զրուցելու համար:';
      if (z.id === 'zone-booth') return 'Կաշվե հարմարավետ խցիկներ՝ շրջապատված առանձնահատուկ նեոնային օղակներով և լուսային վահանակներով:';
      if (z.id === 'zone-hologram') return 'Մեր ամենաշքեղ կենտրոնական օղակը՝ անմիջապես ակտիվ 3D նեոնային հոլոգրաֆիկ պրոյեկցիաների հարևանությամբ:';
      if (z.id === 'zone-lounge') return 'Մինիմալիստական ոճով լողացող բազմոցներ՝ Նեո-Տոկիոյի լուսավոր հորիզոնի տպավորիչ տեսարանով:';
    }
    return z.description;
  };

  const getLocalizedZoneCapacity = (z: LoungeZone) => {
    if (language === 'ru') {
      if (z.id === 'zone-counter') return '1 – 2 Гостя';
      if (z.id === 'zone-booth') return '3 – 6 Гостей';
      if (z.id === 'zone-hologram') return '2 – 4 Гостя';
      if (z.id === 'zone-lounge') return '2 – 8 Гостей';
    }
    if (language === 'am') {
      if (z.id === 'zone-counter') return '1 - 2 Հյուր';
      if (z.id === 'zone-booth') return '3 - 6 Հյուր';
      if (z.id === 'zone-hologram') return '2 - 4 Հյուր';
      if (z.id === 'zone-lounge') return '2 - 8 Հյուր';
    }
    return z.capacity;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !date || !time) return;

    const matchedZone = LOUNGE_ZONES.find(z => z.id === selectedZone);

    const booking: Reservation = {
      id: `res-${Date.now()}`,
      name,
      guestsCount,
      date,
      time,
      zoneId: selectedZone,
      zoneName: matchedZone ? getLocalizedZoneName(matchedZone) : 'VIP Lounge',
      specialDrinkId: prefilledDrink || undefined,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    localStorage.setItem('neon_soul_active_reservation', JSON.stringify(booking));
    setActiveReservation(booking);
    
    // Clear inputs upon successful submission
    setName('');
    setDate('');
    setTime('');
  };

  const handleCancelBooking = () => {
    if (!showCancelConfirm) {
      setShowCancelConfirm(true);
      return;
    }
    // Perform actual purge/void
    localStorage.removeItem('neon_soul_active_reservation');

    // Also remove from local list if in admin panel databases to keep integrated systems in sync
    const localRes = localStorage.getItem('neon_soul_reservations');
    if (localRes) {
      try {
        const parsed = JSON.parse(localRes);
        if (activeReservation) {
          const updated = parsed.filter((r: any) => r.id !== activeReservation.id);
          localStorage.setItem('neon_soul_reservations', JSON.stringify(updated));
        }
      } catch (e) {}
    }

    setActiveReservation(null);
    setShowCancelConfirm(false);
  };

  const activeZoneInfo = LOUNGE_ZONES.find(z => z.id === selectedZone);

  return (
    <div className="py-24 bg-zinc-950 text-white relative border-t border-zinc-900" id="reservations">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Module Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-white tracking-wide">
            {t('res.title')}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-pink to-neon-cyan mx-auto mt-4"></div>
        </div>

        {/* Floating gradient card outer bezel matching screens strictly */}
        <div className="relative">
          
          {/* Neon gradient glowing borders */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan rounded-none opacity-80 blur-[1px] pointer-events-none"></div>
          
          <div className="relative bg-zinc-950 p-8 md:p-14 border border-zinc-900 text-center">
            
            <AnimatePresence mode="wait">
              {!activeReservation ? (
                /* Main Interactive Form with 2D Seating Selector included */
                <motion.div 
                   key="booking-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8 text-white"
                >
                  {/* Form Title banner */}
                  <div>
                    <h3 className="font-serif text-3xl md:text-4xl text-zinc-100 italic tracking-wide">
                      {t('res.heading')}
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 mt-2 font-light tracking-widest uppercase">
                      {t('res.sub')}
                    </p>
                  </div>

                  {/* Preloaded drink notifier */}
                  {prefilledDrink && (
                    <div className="bg-neon-pink/10 border border-neon-pink/30 p-3 flex justify-between items-center text-left">
                      <div>
                        <span className="font-mono text-[9px] text-[#ff4b91] uppercase font-bold block">{t('res.savedDrink')}</span>
                        {language === 'ru' ? (
                          <p className="text-xs text-zinc-200 mt-0.5">Ваш составленный коктейль <strong>{prefilledDrink}</strong> привязан к вашему заказу!</p>
                        ) : language === 'am' ? (
                          <p className="text-xs text-zinc-200 mt-0.5">Ձեր ստեղծած <strong>{prefilledDrink}</strong> կոկտեյլը կցված է ձեր պատվերին:</p>
                        ) : (
                          <p className="text-xs text-zinc-200 mt-0.5">Your bespoke <strong>{prefilledDrink}</strong> is flagged for your table!</p>
                        )}
                      </div>
                      <button 
                        onClick={() => {
                          localStorage.removeItem('neon_soul_preferred_drink');
                          setPrefilledDrink(null);
                        }}
                        className="text-[10px] font-mono text-zinc-505 hover:text-white underline cursor-pointer"
                      >
                        {t('res.remove')}
                      </button>
                    </div>
                  )}

                  <form onSubmit={handleBookingSubmit} className="space-y-6">
                    
                    {/* Input Field Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      
                      {/* Name Input */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                          {t('res.labelName')}
                        </label>
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={language === 'ru' ? 'Введите ваше имя' : language === 'am' ? 'Մուտքագրեք ձեր անունը' : 'Enter your name'}
                          className="w-full bg-zinc-900/50 p-3 text-sm text-zinc-200 border border-zinc-900 focus:outline-none focus:border-neon-pink transition-colors h-12 rounded-none"
                          id="res-input-name"
                        />
                      </div>

                      {/* Guests Dropdown */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                          {t('res.labelGuests')}
                        </label>
                        <select 
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(Number(e.target.value))}
                          className="w-full bg-zinc-900/50 p-3 text-sm text-zinc-200 border border-zinc-900 focus:outline-none focus:border-neon-pink transition-colors h-12 rounded-none select-glass appearance-none pr-8 cursor-pointer text-white"
                          id="res-input-guests"
                        >
                          <option value={1}>1 {language === 'ru' ? 'Гость' : language === 'am' ? 'Հյուր' : 'Guest'}</option>
                          <option value={2}>2 {language === 'ru' ? 'Гостя' : language === 'am' ? 'Հյուր' : 'Guests'}</option>
                          <option value={3}>3 {language === 'ru' ? 'Гостя' : language === 'am' ? 'Հյուր' : 'Guests'}</option>
                          <option value={4}>4 {language === 'ru' ? 'Гостя' : language === 'am' ? 'Հյուր' : 'Guests'}</option>
                          <option value={5}>5 {language === 'ru' ? 'Гостей' : language === 'am' ? 'Հյուր' : 'Guests'}</option>
                          <option value={6}>6 {language === 'ru' ? 'Гостей' : language === 'am' ? 'Հյուր' : 'Guests'}</option>
                          <option value={7}>7 {language === 'ru' ? 'Гостей (Синдикат)' : language === 'am' ? 'Հյուր (Սինդիկատ)' : 'Guests (Syndicate)'}</option>
                          <option value={8}>8 {language === 'ru' ? 'Гостей (Гранд VIP)' : language === 'am' ? 'Հյուր (Գրանդ VIP)' : 'Guests (Grand VIP)'}</option>
                        </select>
                      </div>

                      {/* Date */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                          {t('res.labelDate')}
                        </label>
                        <input 
                          type="date" 
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-zinc-900/50 p-3 text-sm text-zinc-200 border border-zinc-900 focus:outline-none focus:border-neon-pink transition-colors h-12 rounded-none cursor-pointer"
                          id="res-input-date"
                        />
                      </div>

                      {/* Time */}
                      <div className="space-y-2">
                        <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                          {t('res.labelTime')}
                        </label>
                        <input 
                          type="time" 
                          required
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="w-full bg-zinc-900/50 p-3 text-sm text-zinc-200 border border-zinc-900 focus:outline-none focus:border-neon-pink transition-colors h-12 rounded-none cursor-pointer"
                          id="res-input-time"
                        />
                      </div>
                    </div>

                    {/* INTERACTIVE 2D ZONE ARCHITECTURE SELECTOR */}
                    <div className="border-t border-zinc-900 pt-6 text-left">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                          {t('res.blueprintTitle')}
                        </span>
                        <button 
                          type="button" 
                          onClick={() => setShowZoneDetails(!showZoneDetails)}
                          className="font-mono text-[10px] text-neon-cyan uppercase hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <Eye size={12} /> {showZoneDetails ? t('res.hideGuide') : t('res.showGuide')}
                        </button>
                      </div>

                      {/* 2D seating layout map */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {LOUNGE_ZONES.map((zone) => {
                          const isSelected = selectedZone === zone.id;
                          return (
                            <button
                              key={zone.id}
                              type="button"
                              onClick={() => setSelectedZone(zone.id)}
                              className={`p-4 border transition-all text-left relative overflow-hidden flex flex-col justify-between h-32 rounded-none cursor-pointer ${
                                isSelected 
                                  ? 'border-neon-cyan bg-neon-cyan/5 shadow-[rgba(0,240,255,0.05)_0_0_15px]' 
                                  : 'border-zinc-900 bg-zinc-950/40 hover:border-zinc-800'
                              }`}
                            >
                              <div>
                                <h4 className="font-serif text-sm text-zinc-200">{getLocalizedZoneName(zone)}</h4>
                                <span className="text-[10px] font-mono text-zinc-500 block mt-1">{getLocalizedZoneCapacity(zone)}</span>
                              </div>
                              <div className="flex items-center justify-between mt-4">
                                <span className={`w-2 h-2 rounded-full ${
                                  zone.id === 'zone-hologram' ? 'bg-purple-500' :
                                  zone.id === 'zone-booth' ? 'bg-neon-pink' :
                                  zone.id === 'zone-counter' ? 'bg-neon-cyan' : 'bg-indigo-400'
                                }`}></span>
                                <span className="font-mono text-[9px] text-zinc-500">{zone.activeGuests} {t('res.slotsFull')}</span>
                              </div>
                              {isSelected && (
                                <div className="absolute right-0 top-0 w-8 h-8 flex items-center justify-center bg-neon-cyan text-black">
                                  <span className="text-xs font-bold font-mono">✓</span>
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Zone description expander */}
                      {showZoneDetails && activeZoneInfo && (
                        <div className="bg-zinc-900/60 p-4 border border-zinc-800 text-sm font-light space-y-1">
                          <p className="font-mono text-[9px] text-[#ff4b91] uppercase">{t('res.archProfile')}</p>
                          <p className="text-zinc-200 font-medium font-serif text-base">{getLocalizedZoneName(activeZoneInfo)}</p>
                          <p className="text-zinc-400 text-xs mt-1 leading-relaxed">{getLocalizedZoneDesc(activeZoneInfo)}</p>
                        </div>
                      )}
                    </div>

                    {/* Confirm Button precisely matching design visual styling */}
                    <button
                      type="submit"
                      className="w-full bg-[#ff4b91] hover:bg-opacity-90 text-black font-mono text-xs font-semibold py-4 uppercase tracking-widest transition-all h-12 flex items-center justify-center cursor-pointer"
                      id="res-submit-button"
                    >
                      {t('res.confirmBtn')}
                    </button>
                  </form>
                </motion.div>
              ) : (
                /* Ticket Detail confirmation card if reservations created */
                <motion.div 
                  key="booking-success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-center text-white"
                >
                  <div className="w-16 h-16 rounded-full bg-neon-cyan/10 border border-neon-cyan flex items-center justify-center mx-auto mb-2 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                    <ShieldCheck size={32} className="text-neon-cyan animated pulse" />
                  </div>

                  <div>
                    <h3 className="font-serif text-3xl text-white">{t('res.successTitle')}</h3>
                    <p className="font-sans text-xs text-zinc-400 mt-2 font-light">
                      {t('res.successDesc')}
                    </p>
                  </div>

                  {/* Summary ticket blueprint */}
                  <div className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 rounded-none p-6 text-left space-y-4">
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.passRef')}</span>
                        <span className="font-mono text-xs text-neon-cyan font-bold">{activeReservation.id}</span>
                      </div>
                      <span className="font-mono text-[9px] text-zinc-300 bg-zinc-950 border border-zinc-800 px-2 py-1 font-bold">{t('res.locked')}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.patron')}</span>
                        <span className="text-sm font-sans font-medium text-white">{activeReservation.name}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.guests')}</span>
                        <span className="text-sm font-sans font-medium text-zinc-200">{activeReservation.guestsCount} {t('res.seatsAllocated')}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.schedDate')}</span>
                        <span className="text-sm font-mono text-zinc-200">{activeReservation.date}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.entryTime')}</span>
                        <span className="text-sm font-mono text-zinc-200">{activeReservation.time}</span>
                      </div>
                      <div className="col-span-2 border-t border-zinc-800 pt-3">
                        <span className="font-mono text-[9px] text-zinc-500 uppercase block">{t('res.reservedZone')}</span>
                        <span className="text-sm font-serif text-white block mt-0.5">{activeReservation.zoneName}</span>
                      </div>
                    </div>

                    {activeReservation.specialDrinkId && (
                      <div className="bg-zinc-950 p-3 border border-zinc-800">
                        <span className="font-mono text-[8px] text-neon-pink block font-bold uppercase">{t('res.preordered')}</span>
                        <span className="text-xs text-zinc-300 block font-serif">{activeReservation.specialDrinkId}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4 max-w-md mx-auto">
                    <button
                      onClick={handleCancelBooking}
                      onMouseLeave={() => setShowCancelConfirm(false)}
                      className={`flex-1 font-mono text-xs uppercase tracking-widest py-3 flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        showCancelConfirm 
                          ? 'bg-red-500/20 text-red-500 border border-red-500/50 animate-pulse'
                          : 'border border-zinc-800 hover:border-red-500/50 hover:bg-red-500/5 text-zinc-500 hover:text-red-400'
                      }`}
                    >
                      <Trash2 size={12} />
                      {showCancelConfirm 
                        ? (language === 'ru' ? 'ПОДТВЕРДИТЬ УДАЛЕНИЕ' : language === 'am' ? 'ՍԵՂՄԵԼ ՀԱՍՏԱՏԵԼՈՒ' : 'CLICK TO CONFIRM') 
                        : t('res.voidBtn')}
                    </button>
                    <button
                      onClick={() => {
                        localStorage.removeItem('neon_soul_active_reservation');
                        setActiveReservation(null);
                      }}
                      className="flex-1 bg-white text-black font-mono text-xs font-semibold py-3 uppercase tracking-widest transition-all hover:bg-zinc-200 cursor-pointer"
                    >
                      {t('res.bookAnother')}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
