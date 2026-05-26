/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { COCKTAILS } from '../data';
import { Cocktail, CustomCocktail } from '../types';
import { FlaskConical, Sparkles, Check, ChevronRight, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage, LanguageType } from '../context/LanguageContext';

const SPIRITS = [
  { 
    name: { en: 'Astral Dry Gin', ru: 'Астральный сухой джин', am: 'Աստղային չոր ջին' }, 
    description: { en: 'Infused with stardust botanicals', ru: 'Настоян на ботанических звездной пыли', am: 'Պատրաստված է տիեզերական փոշու բույսերով' }, 
    baseColor: '#9d4edd' 
  },
  { 
    name: { en: 'Glacial Cyber Vodka', ru: 'Ледниковая кибер-водка', am: 'Սառցադաշտային կիբեռ-օղի' }, 
    description: { en: 'Triple distilled at sub-zero temperatures', ru: 'Тройная дистилляция при отрицательных температурах', am: 'Եռակի թորված զրոյից ցածր ջերմաստիճանում' }, 
    baseColor: '#00f0ff' 
  },
  { 
    name: { en: 'Reserve Kentucky Bourbon', ru: 'Резервный кентуккийский бурбон', am: 'Ռեզերվային Կենտուկի բուրբոն' }, 
    description: { en: 'Charred oak barrels from Old Earth', ru: 'Обожженные дубовые бочки со Старой Земли', am: 'Այրված կաղնու տակառներ Հին Երկրից' }, 
    baseColor: '#f39c12' 
  },
  { 
    name: { en: 'Synthetic Nano-Mezcal', description: 'Smoky, organic-equivalent high', baseColor: '#2ecc71' },
    nameObj: { en: 'Synthetic Nano-Mezcal', ru: 'Синтетический нано-мескаль', am: 'Սինթետիկ նանո-մեսկալ' },
    descriptionObj: { en: 'Smoky, organic-equivalent high', ru: 'Дымный, органически эквивалентный эффект', am: 'Ծխոտ, օրգանականին համարժեք ազդեցությամբ' },
    baseColor: '#2ecc71'
  },
];

const ADDITIVES = [
  { 
    name: { en: 'Illuminated Violet Dust', ru: 'Светящаяся фиолетовая пыль', am: 'Լուսավոր մանուշակագույն փոշի' }, 
    effect: { en: 'Beautiful iridescent magenta shimmer', ru: 'Прекрасное радужное пурпурное сияние', am: 'Գեղեցիկ ծիածանագույն մաջենտա փայլ' }, 
    color: '#ff4b91' 
  },
  { 
    name: { en: 'Liquid Quantum-Mint', ru: 'Жидкая квантовая мята', am: 'Հեղուկ քվանտային անանուխ' }, 
    effect: { en: 'Hyper-refreshing cool throat lock', ru: 'Гипер-освежающий холодный эффект в горле', am: 'Հիպեր-թարմացնող սառնության զգացողություն' }, 
    color: '#00f0ff' 
  },
  { 
    name: { en: 'Activated Plasma Orange', ru: 'Активированный плазменный апельсин', am: 'Ակտիվացված պլազմային նարինջ' }, 
    effect: { en: 'Slightly citric carbonated warm buzz', ru: 'Слегка цитрусовый газированный эффект тепла', am: 'Թույլ ցիտրուսային գազավորված տաք ազդեցություն' }, 
    color: '#e67e22' 
  },
  { 
    name: { en: 'Carbon-Mesh Powder', ru: 'Углеродная порошковая смесь', am: 'Ածխածնային ցանցի փոշի' }, 
    effect: { en: 'Eerie, smoky pitch-black finish', ru: 'Жутковатый дымный смоляно-черный финал', am: 'Միստիկ, ծխագույն կատարյալ սև երանգ' }, 
    color: '#34495e' 
  },
];

const PROFILES = [
  { nameKey: 'Hyper-Sweet', note: { en: 'Sugary, fruit-forward cyber punch', ru: 'Сладкий, насыщенно-фруктовый кибер-пунш', am: 'Քաղցր, մրգային կիբեռ-փանչ' } },
  { nameKey: 'Pure Stiff', note: { en: 'Extremely strong dry corporate grade', ru: 'Экстремально крепкий сухой напиток корпоративного класса', am: 'Ծայրահեղ թունդ չոր կորպորատիվ դասի խմիչք' } },
  { nameKey: 'Aromatic Smoked', note: { en: 'Swirling woodsmoke, slow sip', ru: 'Вихрь древесного дыма для неторопливого потягивания', am: 'Փայտի ծխի նուրբ հյուսվածք դանդաղ ըմպելու համար' } },
  { nameKey: 'Sub-Zero Crisp', note: { en: 'Ice-cold carbonated, ultra refreshing', ru: 'Ледяной, газированный и ультра-освежающий', am: 'Սառցե, գազավորված և ուլտրա-թարմացնող' } },
];

export default function CocktailsLab() {
  const { language, t } = useLanguage();
  const [activeCocktail, setActiveCocktail] = useState<Cocktail | null>(null);
  
  // Custom cocktail selection indices
  const [selectedSpiritIdx, setSelectedSpiritIdx] = useState(0);
  const [selectedAdditiveIdx, setSelectedAdditiveIdx] = useState(0);
  const [selectedProfileIdx, setSelectedProfileIdx] = useState(0);
  
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [synthesisStep, setSynthesisStep] = useState(0);
  const [synthesizedResult, setSynthesizedResult] = useState<CustomCocktail | null>(null);

  const synthSteps: Record<LanguageType, string[]> = {
    en: [
      'Initializing quantum shaker cells...',
      'Dispensing premium spirit molecules...',
      'Infusing luminous nano-additives...',
      'Calibrating viscosity and carbonation...',
      'Chamber cooling stabilized at -4°C...',
      'Molecular cocktail synthesis complete.'
    ],
    ru: [
      'Инициализация ячеек квантового шейкера...',
      'Дозирование премиальных спиртовых молекул...',
      'Внедрение светящихся нано-добавок...',
      'Калибровка вязкости и газирования...',
      'Температура стабилизирована на отметке -4°C...',
      'Молекулярный синтез зафиксирован.'
    ],
    am: [
      'Քվանտային շեյքերի բջիջների ակտիվացում...',
      'Պրեմիում ալկոհոլի մոլեկուլների բաշխում...',
      'Լուսավոր նանո-հավելումների ներարկում...',
      'Մածուցիկության և գազավորման կարգավորում...',
      'Խցիկի սառեցումը կայունացվել է -4°C...',
      'Մոլեկուլային կոկտեյլի սինթեզն ավարտված է:'
    ]
  };

  const handleSynthesize = () => {
    setIsSynthesizing(true);
    setSynthesisStep(0);
    setSynthesizedResult(null);

    const activeSteps = synthSteps[language] || synthSteps['en'];

    const interval = setInterval(() => {
      setSynthesisStep((prev) => {
        if (prev >= activeSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            const spirit = SPIRITS[selectedSpiritIdx];
            const additive = ADDITIVES[selectedAdditiveIdx];
            const profile = PROFILES[selectedProfileIdx];
            
            // Localized Name resolution
            const enSpiritName = spirit.nameObj ? spirit.nameObj.en : spirit.name.en;
            const spiritNameText = spirit.nameObj ? spirit.nameObj[language] : (spirit.name as Record<LanguageType, string>)[language];
            const additiveNameText = additive.name[language];
            const profileNoteText = profile.note[language];

            // Generating localized name
            let customName = '';
            if (language === 'ru') {
              customName = `${spiritNameText.split(' ')[0]} ${additiveNameText.split(' ').pop()}`;
            } else if (language === 'am') {
              customName = `${additiveNameText.split(' ').pop()} ${spiritNameText}`;
            } else {
              customName = `The ${enSpiritName.split(' ')[1] || 'Quantum'} ${additive.name.en.split(' ').pop() || 'Shimmer'}`;
            }

            const customDesc = `${profileNoteText}. ${spiritNameText} & ${additiveNameText}.`;

            setSynthesizedResult({
              baseSpirit: spiritNameText,
              additive: additiveNameText,
              profile: profile.nameKey,
              colorHex: additive.color,
              synthesizedName: customName,
              customDescription: customDesc
            });
            setIsSynthesizing(false);
          }, 800);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
  };

  const activeSteps = synthSteps[language] || synthSteps['en'];

  // Localized cocktail fields
  const getLocalizedCocktailName = (c: Cocktail) => {
    if (language === 'ru') {
      if (c.id === 'cocktail-1') return 'Кибер Маргарита';
      if (c.id === 'cocktail-2') return 'Неоновый Саур';
      if (c.id === 'cocktail-3') return 'Токийский Слинг';
    }
    if (language === 'am') {
      if (c.id === 'cocktail-1') return 'Կիբեռ Մարգարիտա';
      if (c.id === 'cocktail-2') return 'Նեոնային Սաուր';
      if (c.id === 'cocktail-3') return 'Տոկիո Սլինգ';
    }
    return c.name;
  };

  const getLocalizedCocktailDesc = (c: Cocktail) => {
    if (language === 'ru') {
      if (c.id === 'cocktail-1') return 'Энергетическая текила с флуоресцентным соком лайма и соляной пеной синего спектра.';
      if (c.id === 'cocktail-2') return 'Свечение ультрафиолетового джина, настоянного на лаванде, кислой вишне и азотной пене.';
      if (c.id === 'cocktail-3') return 'Спелый джин, розовый молекулярный экстракт, свежевыжатый сок юдзу и капля плазменного сиропа.';
    }
    if (language === 'am') {
      if (c.id === 'cocktail-1') return 'Էներգետիկ տեկիլա՝ ֆլուորեսցենտային լայմի հյութով և կապույտ սպեկտրի աղի փրփուրով:';
      if (c.id === 'cocktail-2') return 'Ուլտրամանուշակագույն ջին՝ թուրմով պատրաստված լավանդայով, թթու բալով և ազոտային փրփուրով:';
      if (c.id === 'cocktail-3') return 'Հասած ջին, վարդագույն մոլեկուլային էքստրակտ, յուզուի թարմ քամած հյութ և պլազմային օշարակ:';
    }
    return c.description;
  };

  const getLocalizedIngredients = (c: Cocktail) => {
    if (language === 'ru') {
      if (c.id === 'cocktail-1') return ['60 мл Энергетической текилы', '30 мл Флуоресцентного сока лайма', '15 мл Экстракта мандарина', 'Голубая неоновая соляная кайма'];
      if (c.id === 'cocktail-2') return ['50 мл Ультрафиолетового джина', '25 мл Свежего экстракта лаванды', '20 мл Сиропа кислой вишни', 'Слой азотной пены'];
      if (c.id === 'cocktail-3') return ['45 мл Сухого ретро-джина', '30 мл Натурального сока Юдзу', '15 мл Настойки дикой розы', 'Капли активного плазменного сиропа'];
    }
    if (language === 'am') {
      if (c.id === 'cocktail-1') return ['60 մլ Էներգետիկ տեկիլա', '30 մլ Ֆլուորեսցենտային լայմի հյութ', '15 մլ Մանդարինի էքստրակտ', 'Կապույտ նեոնային աղե եզրագիծ'];
      if (c.id === 'cocktail-2') return ['50 մլ Ուլտրամանուշակագույն ջին', '25 մլ Լավանդայի թարմ էքստրակտ', '20 մլ Թթու բալի օշարակ', 'Ազոտային փրփուրի շերտ'];
      if (c.id === 'cocktail-3') return ['45 մլ Չոր ռետրո-ջին', '30 մլ Յուզուի բնական հյութ', '15 մլ Վայրի վարդի թուրմ', 'Ակտիվ պլազմային օշարակի կաթիլներ'];
    }
    return c.ingredients;
  };

  return (
    <div className="py-24" id="mixology">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-6xl text-white tracking-wide mb-4">
            {t('mixology.title')}
          </h2>
          <p className="font-sans text-sm text-zinc-400 tracking-widest uppercase">
            {t('mixology.subtitle')}
          </p>
          <div className="w-16 h-[2px] bg-gradient-to-r from-neon-pink to-neon-cyan mx-auto mt-6"></div>
        </div>

        {/* Cocktails Grid (Matching the image style EXACTLY) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {COCKTAILS.slice(0, 3).map((cocktail) => (
            <div 
              key={cocktail.id}
              className="group bg-zinc-950/80 border border-zinc-900 rounded-none overflow-hidden hover:border-zinc-700/80 transition-all duration-500 flex flex-col justify-between"
              id={`cocktail-card-${cocktail.id}`}
            >
              {/* Image Container with subtle hover scale */}
              <div className="relative aspect-square w-full overflow-hidden bg-black">
                <img 
                  src={cocktail.image} 
                  alt={cocktail.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-90"></div>
                
                {/* Embedded tag strictly matching image layout */}
                <div className="absolute bottom-6 left-6">
                  <span className="font-mono text-[9px] font-semibold tracking-widest text-[#ff4b91] border border-[#ff4b91]/50 px-2.5 py-0.5 rounded-none bg-zinc-950/90 uppercase">
                    {cocktail.tag}
                  </span>
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 pt-2 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-2xl text-zinc-100 group-hover:text-white transition-colors duration-300">
                    {getLocalizedCocktailName(cocktail)}
                  </h3>
                  <p className="font-sans text-sm text-zinc-400 font-light leading-relaxed mt-2.5">
                    {getLocalizedCocktailDesc(cocktail)}
                  </p>
                </div>
                
                {/* Learn Ingredients Button */}
                <div className="mt-6 pt-6 border-t border-zinc-900 flex justify-between items-center">
                  <span className="font-mono text-xs text-zinc-500 font-semibold uppercase tracking-wider">
                    {cocktail.price}
                  </span>
                  <button 
                    onClick={() => setActiveCocktail(cocktail)}
                    className="font-mono text-[10px] text-zinc-400 hover:text-white flex items-center gap-1 uppercase tracking-widest transition-colors"
                  >
                    {t('mixology.viewFormula')} <ChevronRight size={12} className="text-neon-pink" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Formula Details Modal */}
        <AnimatePresence>
          {activeCocktail && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-950 border border-zinc-800 p-8 max-w-lg w-full relative"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="font-mono text-[9px] tracking-widest text-neon-pink uppercase">
                      {activeCocktail.tagLabel} • ALC {activeCocktail.alcoholPct}
                    </span>
                    <h4 className="font-serif text-3xl text-white mt-1">{getLocalizedCocktailName(activeCocktail)}</h4>
                  </div>
                  <button 
                    onClick={() => setActiveCocktail(null)}
                    className="text-zinc-500 hover:text-white font-mono text-sm uppercase px-2 py-1 border border-zinc-800"
                  >
                    {t('mixology.close')}
                  </button>
                </div>

                <div className="relative aspect-video w-full mb-6 bg-zinc-900 border border-zinc-800">
                  <img 
                    src={activeCocktail.image} 
                    alt={activeCocktail.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950 p-4">
                    <p className="text-zinc-300 text-sm font-light italic">"{getLocalizedCocktailDesc(activeCocktail)}"</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h5 className="font-mono text-xs text-zinc-400 uppercase tracking-widest">{t('mixology.composition')}</h5>
                  <ul className="space-y-2.5">
                    {getLocalizedIngredients(activeCocktail).map((ing, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-zinc-300 text-sm font-light">
                        <Check size={14} className="text-neon-cyan mt-1 shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex gap-4">
                  <div className="bg-zinc-900 border border-zinc-800 px-4 py-3 flex-1 flex flex-col justify-center">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase">{t('mixology.interactiveCost')}</span>
                    <span className="text-white text-lg font-mono font-medium">{activeCocktail.price}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setActiveCocktail(null);
                      const reserveElement = document.getElementById('reservations');
                      if (reserveElement) {
                        reserveElement.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="bg-transparent hover:bg-white text-white hover:text-black border border-white font-mono text-xs uppercase tracking-widest transition-all px-6 py-3 flex items-center justify-center gap-2"
                  >
                    {t('mixology.reserveToDrink')}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Interactive Molecular Synthesis Lab (AMAZING ADDED CRAFT) */}
        <div className="bg-zinc-950/60 border border-zinc-900 p-8 md:p-12 relative overflow-hidden">
          {/* Neon background glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-neon-pink/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-cyan/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row gap-12 items-center">
            {/* Left Column: Interactive Inputs */}
            <div className="w-full lg:w-3/5 space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-2 text-neon-cyan">
                  <FlaskConical size={18} />
                  <span className="font-mono text-xs uppercase tracking-widest">{t('lab.title')}</span>
                </div>
                <h3 className="font-serif text-3xl md:text-4xl text-white">
                  {t('lab.heading')}
                </h3>
                <p className="font-sans text-sm text-zinc-400 mt-2 font-light">
                  {t('lab.desc')}
                </p>
              </div>

              {/* Selector Panels */}
              <div className="space-y-6">
                {/* 1. Base Spirit Selection */}
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-3">
                    {t('lab.spiritTitle')}
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {SPIRITS.map((s, idx) => {
                      const spiritName = s.nameObj ? s.nameObj[language] : (s.name as Record<LanguageType, string>)[language];
                      const spiritDesc = s.descriptionObj ? s.descriptionObj[language] : (s.description as Record<LanguageType, string>)[language];
                      const isSelected = selectedSpiritIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedSpiritIdx(idx)}
                          className={`text-left p-3 border transition-all duration-300 relative ${
                            isSelected 
                              ? 'border-neon-cyan bg-neon-cyan/5' 
                              : 'border-zinc-900 hover:border-zinc-800 bg-zinc-950/50'
                          }`}
                        >
                          <span className="font-mono text-xs block text-white font-medium">{spiritName}</span>
                          <span className="text-[10px] text-zinc-500 block mt-1 font-light">{spiritDesc}</span>
                          {isSelected && (
                            <span className="absolute right-2.5 top-2.5 w-1.5 h-1.5 rounded-full bg-neon-cyan"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Cyber Additive Selection */}
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-3">
                    {t('lab.additiveTitle')}
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {ADDITIVES.map((a, idx) => {
                      const additiveName = a.name[language];
                      const additiveEffect = a.effect[language];
                      const isSelected = selectedAdditiveIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedAdditiveIdx(idx)}
                          className={`text-left p-3 border transition-all duration-300 relative ${
                            isSelected 
                              ? 'border-neon-pink bg-neon-pink/5' 
                              : 'border-zinc-900 hover:border-zinc-800 bg-zinc-950/50'
                          }`}
                        >
                          <span className="font-mono text-xs block text-white font-medium flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: a.color }}></span>
                            {additiveName}
                          </span>
                          <span className="text-[10px] text-zinc-500 block mt-1 font-light">{additiveEffect}</span>
                          {isSelected && (
                            <span className="absolute right-2.5 top-2.5 w-1.5 h-1.5 rounded-full bg-neon-pink"></span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Taste Profile */}
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block mb-3">
                    {t('lab.profileTitle')}
                  </span>
                  <div className="grid grid-cols-4 gap-2.5">
                    {PROFILES.map((p, idx) => {
                      const isSelected = selectedProfileIdx === idx;
                      return (
                        <button
                          key={idx}
                          onClick={() => setSelectedProfileIdx(idx)}
                          className={`p-2 border font-mono text-[10px] uppercase tracking-wider text-center transition-all ${
                            isSelected 
                              ? 'border-white text-white bg-zinc-900' 
                              : 'border-zinc-900 text-zinc-500 hover:border-zinc-800 hover:text-zinc-300'
                          }`}
                        >
                          {p.nameKey.split('-')[1] || p.nameKey}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Action synthesis trigger */}
              <button
                onClick={handleSynthesize}
                disabled={isSynthesizing}
                className="w-full relative overflow-hidden bg-white text-black font-mono text-xs font-semibold uppercase tracking-widest py-4 transition-all hover:bg-zinc-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSynthesizing ? (
                  <>
                    <Zap size={14} className="animate-bounce text-neon-pink" />
                    <span>{t('lab.synthesizing')}</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="text-neon-pink" />
                    <span>{t('lab.synthesizeBtn')}</span>
                  </>
                )}
              </button>
            </div>

            {/* Right Column: Visualization Box */}
            <div className="w-full lg:w-2/5 flex flex-col justify-center items-center min-h-[380px] bg-zinc-950 border border-zinc-900 p-6 relative">
              <div className="absolute inset-0 bg-radial-gradient from-zinc-950 to-transparent"></div>
              
              {/* Conditional layouts based on state */}
              {!isSynthesizing && !synthesizedResult && (
                <div className="text-center z-10 space-y-4 max-w-xs">
                  <div className="w-16 h-16 rounded-full border border-dashed border-zinc-800 flex items-center justify-center mx-auto mb-2 text-zinc-600">
                    <FlaskConical size={24} />
                  </div>
                  <h4 className="font-serif text-lg text-zinc-400">{t('lab.standby')}</h4>
                  <p className="font-sans text-xs text-zinc-500 font-light">
                    {t('lab.standbyDesc')}
                  </p>
                </div>
              )}

              {/* Progress Synthesizer */}
              {isSynthesizing && (
                <div className="w-full space-y-6 z-10 p-4">
                  <div className="flex flex-col items-center">
                    {/* Pulsing visual container */}
                    <div 
                      className="w-24 h-24 rounded-full border-2 border-zinc-800 flex items-center justify-center relative animate-pulse"
                    >
                      {/* Interactive glowing orb representing the liquid forming */}
                      <div 
                        className="absolute inset-2 rounded-full blur-md opacity-70 transition-colors duration-500"
                        style={{ backgroundColor: ADDITIVES[selectedAdditiveIdx].color }}
                      ></div>
                      <FlaskConical size={32} className="text-zinc-300 relative z-10 animate-spin" style={{ animationDuration: '6s' }} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                       <span>Console</span>
                      <span>{Math.round(((synthesisStep + 1) / activeSteps.length) * 100)}%</span>
                    </div>
                    {/* Custom glass-filled progress bar */}
                    <div className="w-full h-[3px] bg-zinc-900 relative">
                      <div 
                        className="h-full bg-neon-cyan transition-all duration-300 shadow-[0_0_8px_rgba(0,240,255,1)]"
                        style={{ width: `${((synthesisStep + 1) / activeSteps.length) * 100}%` }}
                      ></div>
                    </div>
                    <p className="font-mono text-xs text-center text-neon-cyan mt-1 italic tracking-wide">
                      {activeSteps[synthesisStep]}
                    </p>
                  </div>
                </div>
              )}

              {/* Display Result */}
              {synthesizedResult && !isSynthesizing && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full text-center z-10 space-y-6"
                >
                  <div>
                    <span className="font-mono text-[8px] tracking-widest px-2 py-0.5 border border-neon-cyan/50 text-neon-cyan bg-neon-cyan/5 inline-block mx-auto uppercase">
                      {t('lab.lockedMatrix')}
                    </span>
                    <h4 className="font-serif text-3xl text-white mt-3 leading-tight" style={{ color: synthesizedResult.colorHex }}>
                      {synthesizedResult.synthesizedName}
                    </h4>
                  </div>

                  {/* Glass Mock SVG illustration styled in high-fidelity neon colors */}
                  <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                    {/* Glowing aura */}
                    <div 
                      className="absolute inset-4 rounded-full blur-xl opacity-30 animate-pulse"
                      style={{ backgroundColor: synthesizedResult.colorHex }}
                    ></div>
                    
                    {/* Cybernetic glass svg */}
                    <svg viewBox="0 0 100 100" className="w-28 h-28 relative z-10 drop-shadow-[0_0_8px_rgba(255,75,145,0.4)]">
                      {/* Glass rim outline */}
                      <path d="M15 15 L50 70 L85 15" stroke="white" strokeWidth="1.5" fill="none" opacity="0.6" />
                      {/* Stem and stand */}
                      <line x1="50" y1="70" x2="50" y2="92" stroke="white" strokeWidth="1.5" opacity="0.6" />
                      <line x1="30" y1="92" x2="70" y2="92" stroke="white" strokeWidth="1.5" opacity="0.6" />
                      {/* Fluid colored fill with matching selection */}
                      <path d="M22 25 L50 70 L78 25 Z" fill={synthesizedResult.colorHex} opacity="0.8" />
                      {/* Glowing garnish */}
                      <circle cx="20" cy="20" r="6" fill="#f39c12" opacity="0.9" />
                      <line x1="18" y1="20" x2="25" y2="15" stroke="white" strokeWidth="1" />
                    </svg>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-900 p-4">
                    <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest text-left mb-1.5">{t('lab.compoundAnalysis')}</p>
                    <p className="text-zinc-300 text-xs font-light space-y-2 text-left leading-relaxed">
                      {synthesizedResult.customDescription}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        // Place molecular drink reference in state
                        const nameString = `Custom ${synthesizedResult.synthesizedName}`;
                        localStorage.setItem('neon_soul_preferred_drink', nameString);
                        
                        const alertMsgEn = `"${synthesizedResult.synthesizedName}" saved as your preferred custom mix. When you book a table, this formula is flagged for synthesis!`;
                        const alertMsgRu = `"${synthesizedResult.synthesizedName}" сохранен как ваш предпочтительный коктейль. При заказе столика эта формула будет отправлена на исполнение бармену!`;
                        const alertMsgAm = `«${synthesizedResult.synthesizedName}»-ը պահպանվել է որպես ձեր նախընտրելի կոկտեյլ: Սեղան ամրագրելիս այս բանաձևը կստացվի բարմենի կողմից:`;
                        
                        const alertMsg = language === 'ru' ? alertMsgRu : (language === 'am' ? alertMsgAm : alertMsgEn);
                        alert(alertMsg);
                        
                        const rForm = document.getElementById('reservations');
                        if (rForm) rForm.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="flex-1 bg-zinc-900 border border-zinc-800 text-white font-mono text-[9px] uppercase tracking-widest py-2.5 hover:bg-zinc-800 transition-colors"
                    >
                      {t('lab.reservePreOrder')}
                    </button>
                    <button 
                      onClick={() => setSynthesizedResult(null)}
                      className="border border-zinc-800 text-zinc-500 hover:text-white font-mono text-[9px] uppercase tracking-widest px-3 py-2.5 transition-colors"
                    >
                      {t('lab.clear')}
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
