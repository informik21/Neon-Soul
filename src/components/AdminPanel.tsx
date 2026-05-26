/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Sliders, 
  Database, 
  Users, 
  Activity, 
  Trash2, 
  Edit2, 
  Plus, 
  Check, 
  X, 
  Zap, 
  ShieldAlert, 
  Volume2, 
  Clock, 
  Calendar, 
  FlaskConical, 
  Lock, 
  Unlock,
  Sparkles,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Reservation, LoungeZone, ClubEvent } from '../types';
import { LOUNGE_ZONES } from '../data';

interface AdminPanelProps {
  onCocktailsUpdated?: () => void;
}

const DEFAULT_PASSCODE = 'admin';

const SEED_RESERVATIONS: Reservation[] = [
  {
    id: 'res-seed-1',
    name: 'Major Motoko Kusanagi',
    guestsCount: 2,
    date: '2026-05-29',
    time: '22:30',
    zoneId: 'zone-hologram',
    zoneName: 'The Hologram Ring',
    specialDrinkId: 'The Cyber Shimmer',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 72000000).toISOString()
  },
  {
    id: 'res-seed-2',
    name: 'Tetsuo Shima',
    guestsCount: 4,
    date: '2026-05-30',
    time: '23:15',
    zoneId: 'zone-booth',
    zoneName: 'Cyber-Booth Alpha',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 36000000).toISOString()
  },
  {
    id: 'res-seed-3',
    name: 'Case Hacker.net',
    guestsCount: 1,
    date: '2026-06-01',
    time: '20:00',
    zoneId: 'zone-counter',
    zoneName: 'Mixology Counter',
    specialDrinkId: 'Custom Stardust Matrix',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 18000000).toISOString()
  }
];

export default function AdminPanel({ onCocktailsUpdated }: AdminPanelProps) {
  const { language, t } = useLanguage();
  
  // Authorization Core State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Administration Tabs
  const [activeTab, setActiveTab] = useState<'telemetry' | 'reservations' | 'cocktails'>('telemetry');

  // Core Lists loaded from LocalStorage
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [customDrinks, setCustomDrinks] = useState<any[]>([]);



  // Reservation Form Modal state
  const [showResModal, setShowResModal] = useState(false);
  const [editingRes, setEditingRes] = useState<Reservation | null>(null);

  // Non-blocking Custom Cyber Confirmations state
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<string | null>(null);
  const [deleteConfirmType, setDeleteConfirmType] = useState<'res' | null>(null);
  
  // Custom reservation state
  const [formName, setFormName] = useState('');
  const [formGuests, setFormGuests] = useState(2);
  const [formDate, setFormDate] = useState('');
  const [formTime, setFormTime] = useState('');
  const [formZone, setFormZone] = useState('zone-counter');
  const [formDrink, setFormDrink] = useState('');
  const [formStatus, setFormStatus] = useState<'confirmed' | 'cancelled'>('confirmed');

  // Load and seed database
  useEffect(() => {
    // 1. Reservations
    const localRes = localStorage.getItem('neon_soul_reservations');
    if (localRes) {
      try {
        setReservations(JSON.parse(localRes));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Seed initial bookings
      const activeSingle = localStorage.getItem('neon_soul_active_reservation');
      let combined = [...SEED_RESERVATIONS];
      if (activeSingle) {
        try {
          const constParsed = JSON.parse(activeSingle);
          combined = [constParsed, ...combined];
        } catch (e) {}
      }
      localStorage.setItem('neon_soul_reservations', JSON.stringify(combined));
      setReservations(combined);
    }

    // 2. Bespoke Custom Drinks
    const preferred = localStorage.getItem('neon_soul_preferred_drink');
    const customList: string[] = [];
    if (preferred) {
      customList.push(preferred);
    }
    // Also parse from active syntheses if needed. We'll populate some cool custom recipes.
    setCustomDrinks(customList);
    
    // Check if previously logged in this session
    const prevAuth = sessionStorage.getItem('neon_soul_admin_auth');
    if (prevAuth === 'granted') {
      setIsAuthenticated(true);
    }
  }, []);

  // Save changes helper
  const saveReservations = (updated: Reservation[]) => {
    localStorage.setItem('neon_soul_reservations', JSON.stringify(updated));
    setReservations(updated);

    // Sync active single reservation if modified
    const single = localStorage.getItem('neon_soul_active_reservation');
    if (single) {
      try {
        const parsed = JSON.parse(single);
        const matching = updated.find(r => r.id === parsed.id);
        if (matching) {
          localStorage.setItem('neon_soul_active_reservation', JSON.stringify(matching));
        } else if (!updated.some(r => r.id === parsed.id)) {
          localStorage.removeItem('neon_soul_active_reservation');
        }
      } catch (e) {}
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput.trim().toLowerCase() === DEFAULT_PASSCODE) {
      setIsAuthenticated(true);
      setErrorMsg('');
      sessionStorage.setItem('neon_soul_admin_auth', 'granted');
    } else {
      setErrorMsg(language === 'ru' ? 'НЕВЕРНЫЙ КОД БЕЗОПАСНОСТИ' : language === 'am' ? 'ԱՆՎՏԱՆԳՈՒԹՅԱՆ ՍՏՈՐԱԳՐՈՒԹՅԱՆ ՍԽԱԼ' : 'SECURE ACCESS DENIED - INVALID CORE CODE');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('neon_soul_admin_auth');
    setPasscodeInput('');
  };

  // Create or Update Reservation
  const handleSaveReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formDate || !formTime) return;

    const matchedZone = LOUNGE_ZONES.find(z => z.id === formZone);
    const zoneLabel = matchedZone ? matchedZone.name : 'Vip Lounge';

    if (editingRes) {
      // Editing
      const updated = reservations.map(r => r.id === editingRes.id ? {
        ...r,
        name: formName,
        guestsCount: formGuests,
        date: formDate,
        time: formTime,
        zoneId: formZone,
        zoneName: zoneLabel,
        specialDrinkId: formDrink || undefined,
        status: formStatus
      } : r);
      saveReservations(updated);
    } else {
      // New Reservation
      const newRes: Reservation = {
        id: `res-${Date.now()}`,
        name: formName,
        guestsCount: formGuests,
        date: formDate,
        time: formTime,
        zoneId: formZone,
        zoneName: zoneLabel,
        specialDrinkId: formDrink || undefined,
        status: formStatus,
        createdAt: new Date().toISOString()
      };
      saveReservations([newRes, ...reservations]);
    }

    // Reset Form
    setShowResModal(false);
    setEditingRes(null);
    clearResForm();
  };

  const clearResForm = () => {
    setFormName('');
    setFormGuests(2);
    setFormDate('');
    setFormTime('');
    setFormZone('zone-counter');
    setFormDrink('');
    setFormStatus('confirmed');
  };

  const handleEditClick = (res: Reservation) => {
    setEditingRes(res);
    setFormName(res.name);
    setFormGuests(res.guestsCount);
    setFormDate(res.date);
    setFormTime(res.time);
    setFormZone(res.zoneId);
    setFormDrink(res.specialDrinkId || '');
    setFormStatus(res.status);
    setShowResModal(true);
  };

  const handleDeleteRes = (id: string) => {
    setDeleteConfirmationId(id);
    setDeleteConfirmType('res');
  };

  const executeSystemPurge = () => {
    if (!deleteConfirmationId || !deleteConfirmType) return;
    if (deleteConfirmType === 'res') {
      const updated = reservations.filter(r => r.id !== deleteConfirmationId);
      saveReservations(updated);
    }
    setDeleteConfirmationId(null);
    setDeleteConfirmType(null);
  };

  // Calculated Dashboard metrics
  const totalGuestsBooked = reservations
    .filter(r => r.status === 'confirmed')
    .reduce((sum, curr) => sum + curr.guestsCount, 0);

  const totalRevenueSimulated = reservations
    .filter(r => r.status === 'confirmed')
    .reduce((sum, curr) => sum + (curr.guestsCount * 25), 0); // Approximate static 25¥ entry/drink simulation

  return (
    <div className="py-24 bg-zinc-950 border-t border-b border-zinc-900 text-white relative" id="admin-panel">
      
      {/* Visual cyber mesh background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(18,18,24,0.4)_1px,transparent_1px),linear-gradient(to_bottom,rgba(18,18,24,0.4)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#ff4b91]">
            <Sliders size={18} className="animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest">
              {language === 'ru' ? 'ЦЕНТРАЛЬНОЕ ЯДРО СВЯЗИ' : language === 'am' ? 'ԿԵՆՏՐՈՆԱԿԱՆ ՂԵԿԱՎԱՐՄԱՆ ՎԱՀԱՆԱԿ' : 'SECURE CENTRAL COGNITIVE CORE'}
            </span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-white tracking-wide">
            {language === 'ru' ? 'Панель Управления' : language === 'am' ? 'Կառավարման Վահանակ' : 'Admin Core'}
          </h2>
          <div className="w-20 h-[1.5px] bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan mx-auto mt-4"></div>
        </div>

        {/* Lock / Authentication Gate */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto bg-zinc-950 border border-zinc-900 p-8 text-center relative overflow-hidden">
            {/* Ambient neon corner highlights */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-neon-pink"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-neon-pink"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-neon-cyan"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-neon-cyan"></div>
            
            <Lock size={36} className="text-zinc-500 mx-auto mb-4 animate-bounce" />
            <h3 className="font-serif text-2xl text-white mb-2">
              {language === 'ru' ? 'Вход в терминал' : language === 'am' ? 'Մուտքի Հրաման' : 'Security Clearance'}
            </h3>
            <p className="font-sans text-xs text-zinc-400 font-light mb-6">
              {language === 'ru' 
                ? 'Для получения root-привилегий введите пароль администратора. Заводское значение: (admin)'
                : language === 'am' ? 'Մուտքագրեք ադմինիստրատորի գաղտնագիրը: Լռելյայն՝ (admin)' : 'Provide security authorization signature. Default key: (admin)'}
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="password"
                required
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder={language === 'ru' ? 'Введите код ядра...' : language === 'am' ? 'Մուտքագրեք կոդը...' : 'Enter security passcode...'}
                className="w-full bg-zinc-900 p-3 text-center text-sm font-mono tracking-widest text-[#00f0ff] border border-zinc-800 focus:outline-none focus:border-[#00f0ff] transition-all rounded-none"
              />
              
              {errorMsg && (
                <div className="text-neon-pink font-mono text-[10px] uppercase tracking-wide flex items-center justify-center gap-1.5 animate-pulse">
                  <ShieldAlert size={12} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-white text-black font-mono text-xs font-semibold py-3.5 uppercase tracking-widest hover:bg-zinc-250 transition-all rounded-none"
              >
                {language === 'ru' ? 'АВТОРИЗОВАТЬСЯ' : language === 'am' ? 'ՎԱՎԵՐԱՑՆԵԼ' : 'GRAP ROOT ACCESS'}
              </button>
            </form>
          </div>
        ) : (
          /* Main Root System Dashboard Interface */
          <div className="bg-zinc-950/80 border border-zinc-900 p-6 md:p-10 relative overflow-hidden">
            {/* Glowing borders */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none"></div>

            {/* Dashboard Header Status Ribbon */}
            <div className="border-b border-zinc-900 pb-6 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 block"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500 block absolute top-0 animate-ping"></span>
                </div>
                <div>
                  <span className="font-mono text-[9px] text-zinc-500 uppercase block">{language === 'ru' ? 'ТЕКУЩИЙ СТАТУС ТЕРМИНАЛА' : 'CORE COGNITIVE LINKED'}</span>
                  <p className="font-mono text-xs text-white uppercase font-bold tracking-widest">
                    {language === 'ru' ? 'КАНАЛ ГИПЕРСВЯЗИ С ОПЕРАТОРОМ LIVE' : language === 'am' ? 'ԿԱՊԸ ՀԱՍՏԱՏՎԱԾ Է // ROOT' : 'COGNITIVE SECURE HIGH-GRADE // ROOT ALLOWED'}
                  </p>
                </div>
              </div>

              {/* Action Buttons logout */}
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleLogout}
                  className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 hover:text-white border border-zinc-900 hover:border-zinc-800 px-4 py-2 bg-zinc-950/40 transition-all"
                >
                  {language === 'ru' ? 'ЗАКРЫТЬ СЕССИЮ' : language === 'am' ? 'ԵԼՔ ԾՐԱԳՐԻՑ' : 'TERMINATE LINK'}
                </button>
              </div>
            </div>

            {/* Admin Pills Tab Navigation */}
            <div className="flex flex-wrap border-b border-zinc-900 md:gap-2 mb-8 select-none">
              
              {/* Tab 1: Telemetry */}
              <button
                onClick={() => setActiveTab('telemetry')}
                className={`font-mono text-[10px] uppercase tracking-widest px-6 py-4 border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'telemetry' 
                    ? 'border-[#ff4b91] text-white bg-zinc-900/50' 
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Activity size={14} className="text-[#ff4b91]" />
                <span>{language === 'ru' ? 'Телеметрия' : language === 'am' ? 'Պարամետրեր' : 'Lounge Telemetry'}</span>
              </button>

              {/* Tab 2: Seating Matrix */}
              <button
                onClick={() => setActiveTab('reservations')}
                className={`font-mono text-[10px] uppercase tracking-widest px-6 py-4 border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'reservations' 
                    ? 'border-neon-cyan text-white bg-zinc-900/50' 
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <Database size={14} className="text-neon-cyan" />
                <span>{language === 'ru' ? 'Календарь Брони' : language === 'am' ? 'Ամրագրումներ' : 'Seating Matrix'}</span>
                <span className="font-mono text-[9px] bg-zinc-900 px-1.5 py-0.5 text-zinc-300 font-semibold border border-zinc-800">{reservations.length}</span>
              </button>

              {/* Tab 4: Bespoke cocktail Logs */}
              <button
                onClick={() => setActiveTab('cocktails')}
                className={`font-mono text-[10px] uppercase tracking-widest px-6 py-4 border-b-2 transition-all flex items-center gap-2 ${
                  activeTab === 'cocktails' 
                    ? 'border-yellow-500 text-white bg-zinc-900/50' 
                    : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                <FlaskConical size={14} className="text-yellow-500" />
                <span>{language === 'ru' ? 'Химическая Лаборатория' : language === 'am' ? 'Լաբորատորիա' : 'Bespoke Mixes'}</span>
              </button>
            </div>

            {/* TAB PANELS CONTAINER */}
            <div>
              
              {/* TAB 1: TELEMETRY & LIVE CONTROLLERS */}
              {activeTab === 'telemetry' && (
                <div className="space-y-8 animate-in fade-in duration-300">
                  
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Stat CARD 1: Booked Guests */}
                    <div className="bg-zinc-900/60 p-6 border border-zinc-900 relative">
                      <div className="absolute right-4 top-4 text-neon-cyan"><Users size={20} /></div>
                      <span className="font-mono text-[9px] text-zinc-500 uppercase block">{language === 'ru' ? 'АВТОРИЗОВАННЫЕ ГОСТИ' : 'TAW ALLOCATED PATRONS'}</span>
                      <h4 className="font-serif text-4xl text-white mt-2 font-light">{totalGuestsBooked} <span className="text-zinc-500 text-xs font-mono">/ ({reservations.filter(r => r.status === 'confirmed').length} {language === 'ru' ? 'броней' : 'booking links'})</span></h4>
                      <div className="w-full bg-zinc-950 h-[3px] mt-4 relative">
                        <div className="bg-neon-cyan h-full shadow-[0_0_8px_#00f0ff]" style={{ width: `${Math.min((totalGuestsBooked / 25) * 100, 100)}%` }}></div>
                      </div>
                    </div>

                    {/* Stat CARD 2: Active Events Program */}
                    <div className="bg-zinc-900/60 p-6 border border-zinc-900 relative">
                      <div className="absolute right-4 top-4 text-neon-pink"><Activity size={20} /></div>
                      <span className="font-mono text-[9px] text-zinc-500 uppercase block">{language === 'ru' ? 'АРТИСТЫ & ИВЕНТЫ' : 'LOBBY MATRIX ACTIVATOR'}</span>
                      <h4 className="font-serif text-4xl text-white mt-2 font-light">3 <span className="text-zinc-500 text-xs font-mono">{language === 'ru' ? 'АКТИВНЫЕ ПРОГРАММЫ' : 'PROGRAM TERMINALS'}</span></h4>
                      <p className="text-[10px] text-zinc-500 italic font-mono mt-3">Synthwaves Sessions, Neon Noir, Cyber Lounge Live</p>
                    </div>

                    {/* Stat CARD 3: Simulated Intake */}
                    <div className="bg-zinc-900/60 p-6 border border-zinc-900 relative">
                      <div className="absolute right-4 top-4 text-yellow-500"><Award size={20} /></div>
                      <span className="font-mono text-[9px] text-zinc-500 uppercase block">{language === 'ru' ? 'ПРИБЫЛЬ С ЭЛИКСИРОВ (СИМ)' : 'ESTIMATED CREDITS PROCESSED'}</span>
                      <h4 className="font-serif text-4xl text-yellow-550 mt-2 font-light">{totalRevenueSimulated} ¥</h4>
                      <p className="text-[10px] text-zinc-500 font-mono mt-3">Calculated dynamically based on guests and active formulas.</p>
                    </div>
                  </div>



                </div>
              )}

              {/* TAB 2: SEATING MATRIX RESERVATIONS MANAGER */}
              {activeTab === 'reservations' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  
                  {/* Seating controls bar */}
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif text-2xl text-white">
                      {language === 'ru' ? 'Реестр Книги Гостей' : 'Active Seating Terminals'}
                    </h3>
                    
                    <button
                      onClick={() => {
                        setEditingRes(null);
                        clearResForm();
                        setShowResModal(true);
                      }}
                      className="font-mono text-[10px] uppercase tracking-widest bg-white text-black font-semibold px-4 py-2.5 flex items-center gap-2 hover:bg-zinc-200 transition-all rounded-none"
                    >
                      <Plus size={14} />
                      <span>{language === 'ru' ? 'ДОБАВИТЬ БРОНЬ' : 'NEW REGISTRATION'}</span>
                    </button>
                  </div>

                  {/* Reservations Records Table */}
                  <div className="overflow-x-auto border border-zinc-900">
                    <table className="w-full text-left font-sans text-xs min-w-[700px]">
                      <thead>
                        <tr className="border-b border-zinc-900 bg-zinc-900/20 text-zinc-500 font-mono text-[9px] uppercase tracking-wider select-none">
                          <th className="py-4 px-5">{language === 'ru' ? 'КОД' : 'ID'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'ПАТРОН (ИМЯ)' : 'PATRON'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'МЕСТ' : 'GUESTS'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'ЗОНА' : 'SEATING ZONE'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'ДАТА / ВРЕМЯ' : 'DATE & TIME'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'ПРЕДЗАКАЗ' : 'BESPOKE DRINK'}</th>
                          <th className="py-4 px-5">{language === 'ru' ? 'СТАТУС' : 'STATUS'}</th>
                          <th className="py-4 px-5 text-right">{language === 'ru' ? 'ДЕЙСТВИЯ' : 'ACTIONS'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 font-light text-zinc-300">
                        {reservations.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="py-12 text-center text-zinc-600 font-mono text-[11px] uppercase">
                              {language === 'ru' ? 'Нет активных бронирований' : 'No active terminal links mapped.'}
                            </td>
                          </tr>
                        ) : (
                          reservations.map((res) => (
                            <tr key={res.id} className="hover:bg-zinc-900/20 transition-all duration-300">
                              <td className="py-4.5 px-5 font-mono text-[9px] text-zinc-500">{res.id.substring(0, 10)}</td>
                              <td className="py-4.5 px-5 font-medium text-white">{res.name}</td>
                              <td className="py-4.5 px-5 font-mono">{res.guestsCount}</td>
                              <td className="py-4.5 px-5 font-serif text-zinc-400">{res.zoneName}</td>
                              <td className="py-4.5 px-5 font-mono text-[11px]">
                                <span className="block text-zinc-300">{res.date}</span>
                                <span className="block text-[10px] text-zinc-500 mt-0.5">{res.time}</span>
                              </td>
                              <td className="py-4.5 px-5">
                                {res.specialDrinkId ? (
                                  <span className="inline-flex items-center gap-1 font-serif text-[11px] text-neon-pink">
                                    <FlaskConical size={10} /> {res.specialDrinkId}
                                  </span>
                                ) : (
                                  <span className="text-zinc-600 font-mono text-[10px]">—</span>
                                )}
                              </td>
                              <td className="py-4.5 px-5">
                                <span className={`inline-block px-2 py-0.5 font-mono text-[8px] tracking-widest font-bold uppercase border ${
                                  res.status === 'confirmed' 
                                    ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5' 
                                    : 'border-red-500/40 text-red-400 bg-red-400/5'
                                }`}>
                                  {res.status === 'confirmed' ? (language === 'ru' ? 'ПОДТВЕРЖДЕНО' : 'CONFIRMED') : (language === 'ru' ? 'ОТМЕНЕНО' : 'VOID')}
                                </span>
                              </td>
                              <td className="py-4.5 px-5 text-right">
                                <div className="flex justify-end gap-2.5">
                                  <button 
                                    onClick={() => handleEditClick(res)}
                                    className="p-1.5 border border-zinc-800 hover:border-zinc-500 hover:text-white transition-colors"
                                    title="Edit Link Parameters"
                                  >
                                    <Edit2 size={12} />
                                  </button>
                                  <button 
                                    onClick={() => handleDeleteRes(res.id)}
                                    className="p-1.5 border border-zinc-805 text-zinc-500 hover:text-red-400 hover:border-red-500/50 transition-colors"
                                    title="Void Link"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                </div>
              )}

              {/* TAB 4: CHEMISTRY COCKTAILS DECLASSIFIER PANEL */}
              {activeTab === 'cocktails' && (
                <div className="space-y-6 animate-in fade-in duration-300">
                  <div>
                    <h3 className="font-serif text-2xl text-white mb-2">
                      {language === 'ru' ? 'Логи Кастомных Синтезов' : 'Chemical Bespoke Syntheses'}
                    </h3>
                    <p className="font-sans text-xs text-zinc-400 font-light">
                      {language === 'ru' 
                        ? 'Здесь показана история созданных гостями в Лаборатории кастомных коктейлей.' 
                        : 'View localized compositions that patrons recently formulated at the interactive mixology cells.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {customDrinks.length === 0 ? (
                      <div className="col-span-2 py-12 text-center text-zinc-650 font-mono text-xs uppercase border border-zinc-900">
                        {language === 'ru' ? 'Нет сохраненных пользователем эликсиров' : 'No user customized elixirs logged yet.'}
                      </div>
                    ) : (
                      customDrinks.map((dr, idx) => (
                        <div key={idx} className="bg-zinc-900/60 border border-zinc-900 p-5 space-y-3">
                          <div className="flex items-center gap-2 text-yellow-500">
                            <FlaskConical size={16} />
                            <span className="font-serif text-lg text-white font-medium">{dr}</span>
                          </div>
                          
                          <p className="font-sans text-xs text-zinc-400 font-light">
                            {language === 'ru' 
                              ? 'Этот состав привязан к текущему сеансу браузера как предпочтительная формула для предзаказа стола.' 
                              : 'This customized mixology code is tied to the local active session for real-time cocktail pre-orders.'}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* CREATE & EDIT RESERVATION MATIX OVERLAY MODAL */}
      <AnimatePresence>
        {showResModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border border-zinc-800 p-8 max-w-lg w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <span className="font-mono text-[9px] text-neon-cyan uppercase block tracking-wider">
                    {editingRes ? 'UPDATE MATRIX SEQUENCE' : 'CONSTRUCT NEW SEATING LINK'}
                  </span>
                  <h4 className="font-serif text-2xl text-white mt-1">
                    {editingRes ? (language === 'ru' ? 'Редактировать Бронь' : 'Modify Link Reservation') : (language === 'ru' ? 'Добавить Бронь' : 'Create Table Record')}
                  </h4>
                </div>
                <button 
                  onClick={() => {
                    setShowResModal(false);
                    setEditingRes(null);
                  }}
                  className="text-zinc-500 hover:text-white font-mono text-xs uppercase border border-zinc-900 px-2 py-1"
                >
                  {language === 'ru' ? 'ОТМЕНА' : 'CLOSE'}
                </button>
              </div>

              <form onSubmit={handleSaveReservation} className="space-y-4 text-left">
                
                {/* Patron name */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                    {language === 'ru' ? 'Имя Патрона' : 'Patron Full Name'}
                  </label>
                  <input 
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g., Kusanagi Motoko"
                    className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Guest count */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                      {language === 'ru' ? 'Количество мест' : 'Guest Allocation'}
                    </label>
                    <select
                      value={formGuests}
                      onChange={(e) => setFormGuests(Number(e.target.value))}
                      className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors cursor-pointer text-white"
                    >
                      {[1,2,3,4,5,6,7,8].map(num => (
                        <option key={num} value={num} className="text-white bg-zinc-950">{num} {language === 'ru' ? 'Место(а)' : num === 1 ? 'Guest' : 'Guests'}</option>
                      ))}
                    </select>
                  </div>

                  {/* Seating zone */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                      {language === 'ru' ? 'Локация в Зале' : 'Target Lounge Zone'}
                    </label>
                    <select
                      value={formZone}
                      onChange={(e) => setFormZone(e.target.value)}
                      className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors cursor-pointer"
                    >
                      {LOUNGE_ZONES.map(z => (
                        <option key={z.id} value={z.id}>{z.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Date picker */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                      {language === 'ru' ? 'Дата' : 'Scheduled Date'}
                    </label>
                    <input 
                      type="date"
                      required
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors cursor-pointer"
                    />
                  </div>

                  {/* Time picker */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                      {language === 'ru' ? 'Время прибытия' : 'Target Entry Time'}
                    </label>
                    <input 
                      type="time"
                      required
                      value={formTime}
                      onChange={(e) => setFormTime(e.target.value)}
                      className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors cursor-pointer"
                    />
                  </div>
                </div>

                {/* Preordered drink name */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                    {language === 'ru' ? 'Синтезированный Напиток (Опционально)' : 'Preordered Cocktail Bespoke Reference'}
                  </label>
                  <input 
                    type="text"
                    value={formDrink}
                    onChange={(e) => setFormDrink(e.target.value)}
                    placeholder="e.g., Neon Nectar / Custom Shimmer"
                    className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors"
                  />
                </div>

                {/* Reservation Status */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest block">
                    {language === 'ru' ? 'Статус Брони' : 'Link Connection Status'}
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="w-full bg-zinc-900 p-3 text-sm text-white border border-zinc-800 focus:outline-none focus:border-neon-cyan transition-colors cursor-pointer"
                  >
                    <option value="confirmed">{language === 'ru' ? 'ПОДТВЕРЖДЕНО (CONFIRMED)' : 'CONFIRMED'}</option>
                    <option value="cancelled">{language === 'ru' ? 'АННУЛИРОВАНО (CANCELLED)' : 'CANCELLED'}</option>
                  </select>
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-white text-black font-mono text-xs font-semibold py-4 uppercase tracking-widest hover:bg-zinc-200 transition-all"
                  >
                    {language === 'ru' ? 'СОХРАНИТЬ ДАННЫЕ' : 'ESTABLISH LINK'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SYSTEM PURGE CONFIRMATION DIALOG overlay modal */}
      <AnimatePresence>
        {deleteConfirmationId !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md text-white">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-950 border border-red-900/40 p-8 max-w-sm w-full relative text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-red-500"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-red-500"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500"></div>

              <ShieldAlert size={36} className="text-red-500 mx-auto mb-4 animate-bounce" />
              
              <h4 className="font-serif text-xl text-white">
                {language === 'ru' ? 'КОНФИРМАЦИЯ ОЧИСТКИ' : language === 'am' ? 'ՋՆՋՄԱՆ ՀԱՍՏԱՏՈՒՄ' : 'SYSTEM PURGE REQUEST'}
              </h4>
              <p className="font-sans text-xs text-zinc-400 font-light mt-2 leading-relaxed">
                {language === 'ru' 
                  ? 'Это действие безвозвратно удалит выбранную запись из ядра базы данных.' 
                  : language === 'am' ? 'Այս գործողությունը անդառնալիորեն կջնջի ընտրված գրառումը բազայից:' : 'This execution will permanently void the allocated record from the database flow.'}
              </p>

              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmationId(null);
                    setDeleteConfirmType(null);
                  }}
                  className="bg-zinc-900 text-zinc-400 font-mono text-[10px] uppercase tracking-wider py-3 border border-zinc-800 hover:text-white hover:border-zinc-700 transition-all rounded-none cursor-pointer"
                >
                  {language === 'ru' ? 'ОТМЕНИТЬ' : language === 'am' ? 'ՉԵՂԱՐԿԵԼ' : 'ABORT'}
                </button>
                <button
                  type="button"
                  onClick={executeSystemPurge}
                  className="bg-red-500/20 text-red-400 font-mono text-[10px] uppercase tracking-widest font-bold py-3 border border-red-500 hover:bg-red-500 hover:text-white transition-all rounded-none cursor-pointer"
                >
                  {language === 'ru' ? 'СУПЕР ОЧИСТКА' : language === 'am' ? 'ՄԱՔՐԵԼ' : 'PURGE'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
