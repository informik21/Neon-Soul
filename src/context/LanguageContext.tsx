/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export type LanguageType = 'en' | 'ru' | 'am';

interface LanguageContextProps {
  language: LanguageType;
  setLanguage: (lang: LanguageType) => void;
  t: (key: string) => string;
}

const TRANSLATIONS: Record<LanguageType, Record<string, string>> = {
  en: {
    // Nav & General
    'nav.mixology': 'Mixology',
    'nav.events': 'Events',
    'nav.reservations': 'Reservations',
    'nav.gallery': 'Gallery',
    'nav.admin': 'Admin Core',
    'nav.bookNow': 'BOOK NOW',
    'nav.bookTable': 'BOOK A TABLE',
    'hero.desc': 'A clandestine sanctuary where cybernetic aesthetics meet high-end mixology. Step into the glow.',
    'descend': 'DESCEND',
    
    // Mixology
    'mixology.title': 'Mixology',
    'mixology.subtitle': 'Crafted with precision, infused with light.',
    'mixology.viewFormula': 'View Formula',
    'mixology.formulaTitle': 'Formula Details',
    'mixology.composition': 'Chemical Composition',
    'mixology.interactiveCost': 'Interactive Cost',
    'mixology.close': 'Close',
    'mixology.reserveToDrink': 'Reserve Table To Drink',
    
    // Lab
    'lab.title': 'Molecular Synthesis Lab',
    'lab.heading': 'Design Your Digital Elixir',
    'lab.desc': 'Synthesize an immersive custom drink tailored to your cybernetic biometrics. Select your parameters below and stabilize the mixture.',
    'lab.spiritTitle': '01. Base Spirit Matrix',
    'lab.additiveTitle': '02. Molecular Glow Additive',
    'lab.profileTitle': '03. Flavor Profile Config',
    'lab.synthesizing': 'SYNTHESIZING...',
    'lab.synthesizeBtn': 'SYNTHESIZE COCKTAIL',
    'lab.standby': 'System Standby',
    'lab.standbyDesc': 'No active synthesis. Specify parameters and feed the terminal to initiate chemical binding.',
    'lab.lockedMatrix': 'LOCKED MATRIX • 100% QUALITY',
    'lab.compoundAnalysis': 'Compound Analysis',
    'lab.reservePreOrder': 'Reserve and Pre-Order',
    'lab.clear': 'Clear',
    'lab.savedDrinkTitle': 'SAVED COMPATIBLE DRINK',
    'lab.savedDrinkDesc': 'Your bespoke custom formula is flagged for your table!',
    
    // After Dark / Events
    'events.title': 'After Dark',
    'events.loungeAudio': 'Lounge Audio Engine',
    'events.vipPassBtn': 'GET VIP RSVP',
    'events.myAccessTickets': 'My Secured Access Tickets',
    'events.voidAccess': 'Void Access Permit',
    'events.rsvpTerminal': 'Event RSVP Access Terminal',
    'events.date': 'Terminal Date',
    'events.hours': 'Active Hours',
    'events.guestLineup': 'Interactive Guest Lineup',
    'events.passHolder': 'Pass Holder Name',
    'events.customPlaceholder': 'e.g., Kusanagi Motoko',
    'events.reserveCount': 'Reserve Guest Count',
    'events.guestOption1': '1 Guest - Self Entry',
    'events.guestOption2': '2 Guests - Duo Entry',
    'events.guestOption3': '3 Guests - Team Entry',
    'events.guestOption4': '4 Guests - Syndicate Entry',
    'events.securePassBtn': 'SECURE MY VIP ACCESS',
    'events.successTitle': 'VIP Pass Registered Successfully',
    'events.successDesc': 'Your terminal ticket is active. Present this barcode at the foyer.',
    'events.accessLicense': 'Vault Access License',
    'events.holder': 'HOLDER',
    'events.ticketId': 'TICKET ID',
    'events.doors': 'DOORS',
    'events.transmission': 'TERMINAL DATA TRANSMISSION',
    'events.done': 'DONE',
    
    // Reservations
    'res.title': 'Reservations',
    'res.heading': 'Reserve Your Space',
    'res.sub': 'Secure your terminal in the lounge.',
    'res.remove': 'Remove',
    'res.labelName': 'Name',
    'res.labelGuests': 'Guests',
    'res.labelDate': 'Date',
    'res.labelTime': 'Time',
    'res.blueprintTitle': '02. Select Interactive Seating Blueprint',
    'res.hideGuide': 'Hide Zone Guide',
    'res.showGuide': 'Show Zone Guide',
    'res.capacity': 'Capacity',
    'res.activeSlots': 'slots full',
    'res.archProfile': 'ARCHITECTURAL PROFILE',
    'res.confirmBtn': 'CONFIRM RESERVATION',
    'res.terminalSecured': 'Terminal Secured',
    'res.terminalSecuredDesc': 'Welcome to the glow. Your table at Neon Soul has been authorized.',
    'res.passRef': 'Terminal Pass Reference',
    'res.statusLocked': 'LOCKED',
    'res.patron': 'PATRON',
    'res.allocated': 'Seats Allocated',
    'res.schedDate': 'SCHEDULED DATE',
    'res.entryTime': 'ENTRY TIME',
    'res.seatingZone': 'RESERVED SEATING ZONE',
    'res.preordered': 'PRE-ORDERED FORMULA',
    'res.voidBooking': 'Void Table Booking',
    'res.bookAnother': 'BOOK ANOTHER',
    'res.voidAlert': 'Void your terminal reservation?',
    
    // Gallery
    'gallery.title': 'The Gallery',
    'gallery.sub': 'Bespoke perspectives from within the cyber sanctuary.',
    
    // Footer
    'footer.crafted': 'Crafted for the night.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.contact': 'Contact Us',
    'footer.press': 'Press Kit',
    'footer.rights': '© 2026 NEON SOUL. ALL RIGHTS RESERVED.',
    'footer.shuttleGrid': 'SHUTTLE GRID CODE 3000 // TOKYO-03'
  },
  ru: {
    // Nav & General
    'nav.mixology': 'Миксология',
    'nav.events': 'События',
    'nav.reservations': 'Бронирование',
    'nav.gallery': 'Галерея',
    'nav.admin': 'Админ Ядро',
    'nav.bookNow': 'ЗАКАЗАТЬ',
    'nav.bookTable': 'ЗАКАЗАТЬ СТОЛИК',
    'hero.desc': 'Тайное убежище, где кибернетическая эстетика встречается с изысканной миксологией. Шагните в неоновое свечение.',
    'descend': 'ВНИЗ',
    
    // Mixology
    'mixology.title': 'Миксология',
    'mixology.subtitle': 'Создано с ювелирной точностью, наполнено светом.',
    'mixology.viewFormula': 'Рецепт еликсира',
    'mixology.formulaTitle': 'Детали формулы',
    'mixology.composition': 'Химический состав',
    'mixology.interactiveCost': 'Интерактивная стоимость',
    'mixology.close': 'Закрыть',
    'mixology.reserveToDrink': 'Заказать столик для дегустации',
    
    // Lab
    'lab.title': 'Лаборатория молекулярного синтеза',
    'lab.heading': 'Спроектируйте свой цифровой эликсир',
    'lab.desc': 'Синтезируйте индивидуальный иммерсивный напиток, настроенный под ваши биометрические данные. Выберите параметры ниже и стабилизируйте смесь.',
    'lab.spiritTitle': '01. Матрица базового алкоголя',
    'lab.additiveTitle': '02. Молекулярная светящаяся добавка',
    'lab.profileTitle': '03. Настройка вкусового профиля',
    'lab.synthesizing': 'СИНТЕЗ...',
    'lab.synthesizeBtn': 'СИНТЕЗИРОВАТЬ КОКТЕЙЛЬ',
    'lab.standby': 'Режим ожидания системы',
    'lab.standbyDesc': 'Нет активного синтеза. Задайте параметры и активируйте терминал для запуска молекулярных связей.',
    'lab.lockedMatrix': 'МАТРИЦА ЗАКРЕПЛЕНА • КАЧЕСТВО 100%',
    'lab.compoundAnalysis': 'Анализ соединений',
    'lab.reservePreOrder': 'Заказать столик и предзаказать',
    'lab.clear': 'Сбросить',
    'lab.savedDrinkTitle': 'СОХРАНЕННЫЙ НАПИТОК',
    'lab.savedDrinkDesc': 'Ваша уникальная молекулярная формула зарезервирована для вашего столика!',
    
    // After Dark / Events
    'events.title': 'После заката',
    'events.loungeAudio': 'Акустическая матрица',
    'events.vipPassBtn': 'ПОЛУЧИТЬ VIP RSVP',
    'events.myAccessTickets': 'Забронированные VIP-билеты',
    'events.voidAccess': 'Аннулировать пропуск',
    'events.rsvpTerminal': 'Терминал получения пропусков RSVP',
    'events.date': 'Терминальный день',
    'events.hours': 'Время работы',
    'events.guestLineup': 'Интерактивный состав артистов',
    'events.passHolder': 'Имя владельца пропуска',
    'events.customPlaceholder': 'напр., Мотоко Кусанаги',
    'events.reserveCount': 'Количество гостей',
    'events.guestOption1': '1 Гость - Индивидуальный вход',
    'events.guestOption2': '2 Гостей - Дуэт-вход',
    'events.guestOption3': '3 Гостей - Командный вход',
    'events.guestOption4': '4 Гостей - Вход синдиката',
    'events.securePassBtn': 'ОБЕЗОПАСИТЬ МОЙ ВХОД',
    'events.successTitle': 'VIP пропуск успешно зарегистрирован',
    'events.successDesc': 'Ваш терминальный билет активирован. Покажите этот штрих-код у входа в фойе.',
    'events.accessLicense': 'Лицензия на вход в Хранилище',
    'events.holder': 'ВЛАДЕЛЕЦ',
    'events.ticketId': 'ID БИЛЕТА',
    'events.doors': 'ДВЕРИ',
    'events.transmission': 'ТЕРМИНАЛЬНАЯ ПЕРЕДАЧА ДАННЫХ',
    'events.done': 'ГОТОВО',
    
    // Reservations
    'res.title': 'Бронирование',
    'res.heading': 'Занять терминал',
    'res.sub': 'Забронируйте ваш терминал в нашем зале.',
    'res.remove': 'Удалить',
    'res.labelName': 'Имя',
    'res.labelGuests': 'Количество гостей',
    'res.labelDate': 'Дата',
    'res.labelTime': 'Время',
    'res.blueprintTitle': '02. Интерактивная карта размещения',
    'res.hideGuide': 'Скрыть гид по зонам',
    'res.showGuide': 'Показать гид по зонам',
    'res.capacity': 'Вместимость',
    'res.activeSlots': 'мест занято',
    'res.archProfile': 'АРХИТЕКТУРНЫЙ ПРОФИЛЬ',
    'res.confirmBtn': 'ПОДТВЕРДИТЬ БРОНИРОВАНИЕ',
    'res.terminalSecured': 'Терминал закреплен',
    'res.terminalSecuredDesc': 'Добро пожаловать в сияние. Ваш столик в Neon Soul успешно авторизован.',
    'res.passRef': 'Идентификатор пропуска терминала',
    'res.statusLocked': 'ЗАКРЕПЛЕНО',
    'res.patron': 'КЛИЕНТ',
    'res.allocated': 'Выделено мест',
    'res.schedDate': 'ЗАПЛАНИРОВАННАЯ ДАТА',
    'res.entryTime': 'ВРЕМЯ ПРИБЫТИЯ',
    'res.seatingZone': 'ЗАБРОНИРОВАННАЯ ЗОНА',
    'res.preordered': 'ПРЕДЗАКАЗАННАЯ ФОРМУЛА',
    'res.voidBooking': 'Аннулировать бронь столика',
    'res.bookAnother': 'ЗАДЕСЯТИРОВАТЬ ЕЩЕ',
    'res.voidAlert': 'Удалить бронь вашего терминала?',
    
    // Gallery
    'gallery.title': 'Галерея',
    'gallery.sub': 'Уникальные перспективы из самого сердца кибернетического святилища.',
    
    // Footer
    'footer.crafted': 'Создано для ночи.',
    'footer.privacy': 'Политика конфиденциальности',
    'footer.terms': 'Условия обслуживания',
    'footer.contact': 'Обратная связь',
    'footer.press': 'Пресс-кит',
    'footer.rights': '© 2026 NEON SOUL. ВСЕ ПРАВА ЗАЩИЩЕНЫ.',
    'footer.shuttleGrid': 'КОД ШАТТЛ-СЕТКИ 3000 // ТОКИО-03'
  },
  am: {
    // Nav & General
    'nav.mixology': 'Միքսոլոգիա',
    'nav.events': 'Իրադարձություններ',
    'nav.reservations': 'Ամրագրումներ',
    'nav.gallery': 'Պատկերասրահ',
    'nav.admin': 'Ադմինային Կոր',
    'nav.bookNow': 'ԱՄՐԱԳՐԵԼ',
    'nav.bookTable': 'ԱՄՐԱԳՐԵԼ ՍԵՂԱՆ',
    'hero.desc': 'Գաղտնի ապաստարան, որտեղ կիբեռնետիկական էսթետիկան միախառնվում է բարձրակարգ միքսոլոգիայի հետ: Քայլեք դեպի լույսի տիրույթը:',
    'descend': 'ԻՋՆԵԼ',
    
    // Mixology
    'mixology.title': 'Միքսոլոգիա',
    'mixology.subtitle': 'Պատրաստված է ոսկերչական ճշգրտությամբ, համեմված լույսով:',
    'mixology.viewFormula': 'Դիտել Բանաձևը',
    'mixology.formulaTitle': 'Բանաձևի Մանրամասները',
    'mixology.composition': 'Քիմիական Բաղադրություն',
    'mixology.interactiveCost': 'Ինտերակտիվ Արժեք',
    'mixology.close': 'Փակել',
    'mixology.reserveToDrink': 'Ամրագրել Սեղան Փորձարկման Համար',
    
    // Lab
    'lab.title': 'Մոլեկուլային Սինթեզի Լաբորատորիա',
    'lab.heading': 'Նախագծեք Ձեր Թվային Էլիքսիրը',
    'lab.desc': 'Սինթեզեք անհատականացված էլիքսիր՝ հարմարեցված ձեր կիբեռնետիկական կենսաչափական տվյալներին: Ընտրեք պարամետրերը ստորև և կայունացրեք խառնուրդը:',
    'lab.spiritTitle': '01. Բազային Ալկոհոլի Մատրիցա',
    'lab.additiveTitle': '02. Մոլեկուլային Փայլող Հավելում',
    'lab.profileTitle': '03. Համային Պրոֆիլի Կարգավորում',
    'lab.synthesizing': 'ՍԻՆԹԵԶԱՎՈՐՈՒՄ...',
    'lab.synthesizeBtn': 'ՍԻՆԹԵԶԵԼ ԿՈԿՏԵՅԼԸ',
    'lab.standby': 'Համակարգի Սպասման Ռեժիմ',
    'lab.standbyDesc': 'Ակտիվ սինթեզ չկա: Նշեք պարամետրերը և ակտիվացրեք տերմինալը մոլեկուլային կապերը սկսելու համար:',
    'lab.lockedMatrix': 'ՄԱՏՐԻՑԱՆ ԿԱՅՈՒՆԱՑՎԱԾ Է • 100% ՈՐԱԿ',
    'lab.compoundAnalysis': 'Միացությունների Վերլուծություն',
    'lab.reservePreOrder': 'Ամրագրել և Նախապես Պատվիրել',
    'lab.clear': 'Մաքրել',
    'lab.savedDrinkTitle': 'ՊԱՀՊԱՆՎԱԾ ԽՄԻՉՔ',
    'lab.savedDrinkDesc': 'Ձեր անհատական մոլեկուլային բանաձևը ամրագրված է ձեր սեղանի համար:',
    
    // After Dark / Events
    'events.title': 'Մթնշաղից Հետո',
    'events.loungeAudio': 'Սրահի Ձայնային Մատրիցա',
    'events.vipPassBtn': 'ՍՏԱՆԱԼ VIP RSVP ՄՈՒՏՔ',
    'events.myAccessTickets': 'Իմ Ամրագրված VIP Տոմսերը',
    'events.voidAccess': 'Չեղարկել Անցագիրը',
    'events.rsvpTerminal': 'RSVP Անցագրերի Տերմինալ',
    'events.date': 'Տերմինալի Օր',
    'events.hours': 'Ակտիվ Ժամեր',
    'events.guestLineup': 'Արտիստների Ինտերակտիվ Ցանկ',
    'events.passHolder': 'Անցագրի Տիրոջ Անունը',
    'events.customPlaceholder': 'օր.՝ Մոտոկո Կուսանագի',
    'events.reserveCount': 'Հյուրերի Քանակ',
    'events.guestOption1': '1 Հյուր - Անհատական Մուտք',
    'events.guestOption2': '2 Հյուր - Զույգի Մուտք',
    'events.guestOption3': '3 Հյուր - Խմբային Մուտք',
    'events.guestOption4': '4 Հյուր - Սինդիկատ Մուտք',
    'events.securePassBtn': 'ԱՊԱՀՈՎԵԼ ԻՄ VIP ՄՈՒՏՔԸ',
    'events.successTitle': 'VIP Անցագիրը Հաջողությամբ Գրանցվեց',
    'events.successDesc': 'Ձեր տերմինալային տոմսը ակտիվ է: Ներկայացրեք այս շտրիխ-կոդը մուտքի մոտ:',
    'events.accessLicense': 'Մուտքի Թույլտվության Լիցենզիա',
    'events.holder': 'ՏԵՐԸ',
    'events.ticketId': 'ՏՈՄՍԻ ID',
    'events.doors': 'ԴՌՆԵՐԸ',
    'events.transmission': 'ՏԵՐՄԻՆԱԼԱՅԻՆ ՏՎՅԱԼՆԵՐԻ ՓՈԽԱՆՑՈՒՄ',
    'events.done': 'ԿԱՏԱՐՎԱԾ Է',
    
    // Reservations
    'res.title': 'Ամրագրումներ',
    'res.heading': 'Ամրագրեք Ձեր Տեղը',
    'res.sub': 'Ապահովեք ձեր անձնական տերմինալը սրահում:',
    'res.remove': 'Հեռացնել',
    'res.labelName': 'Անուն',
    'res.labelGuests': 'Հյուրերի քանակ',
    'res.labelDate': 'Ամսաթիվ',
    'res.labelTime': 'Ժամ',
    'res.blueprintTitle': '02. Ընտրեք Ինտերակտիվ Նստատեղերի Քարտեզը',
    'res.hideGuide': 'Թաքցնել Զոնայի Ուղեցույցը',
    'res.showGuide': 'Ցուցադրել Զոնայի Ուղեցույցը',
    'res.capacity': 'Տարողություն',
    'res.activeSlots': 'տեղ զբաղված է',
    'res.archProfile': 'ՃԱՐՏԱՐԱՊԵՏԱԿԱՆ ՊՐՈՖԻԼ',
    'res.confirmBtn': 'ՀԱՍՏԱՏԵԼ ԱՄՐԱԳՐՈՒՄԸ',
    'res.terminalSecured': 'Տերմինալն Ամրագրված է',
    'res.terminalSecuredDesc': 'Բարի գալուստ լույսի տիրույթ: Ձեր սեղանը Neon Soul-ում հաջողությամբ վավերացված է:',
    'res.passRef': 'Տերմինալի Անցագրի Համարը',
    'res.statusLocked': 'ԱՄՐԱԳՐՎԱԾ Է',
    'res.patron': 'ՀԱՃԱԽՈՐԴ',
    'res.allocated': 'Տեղեր հատկացված են',
    'res.schedDate': 'ԱՄՐԱԳՐՎԱԾ ԱՄՍԱԹԻՎ',
    'res.entryTime': 'ԺԱՄԱՆՄԱՆ ԺԱՄԸ',
    'res.seatingZone': 'ԱՄՐԱԳՐՎԱԾ ԳՈՏԻ',
    'res.preordered': 'ՆԱԽԱՊԵՍ ՊԱՏՎԻՐՎԱԾ ԲԱՆԱՁԵՎ',
    'res.voidBooking': 'Չեղարկել Սեղանի Ամրագրումը',
    'res.bookAnother': 'ԱՄՐԱԳՐԵԼ ԵՎՍ ՄԵԿԸ',
    'res.voidAlert': 'Չեղարկե՞լ տերմինալի ամրագրումը:',
    
    // Gallery
    'gallery.title': 'Պատկերասրահ',
    'gallery.sub': 'Յուրահատուկ տեսարաններ կիբեռնետիկական սրբավայրի սրտից:',
    
    // Footer
    'footer.crafted': 'Ստեղծված է գիշերվա համար:',
    'footer.privacy': 'Գաղտնիության Քաղաքականություն',
    'footer.terms': 'Օգտագործման Պայմաններ',
    'footer.contact': 'Հետադարձ Կապ',
    'footer.press': 'Մամուլի Փաթեթ',
    'footer.rights': '© 2026 NEON SOUL. ԲՈԼՈՐ ԻՐԱՎՈՒՆՔՆԵՐԸ ՊԱՇՏՊԱՆՎԱԾ ԵՆ:',
    'footer.shuttleGrid': 'ՄԱՔՈՒՐ ՑԱՆՑԻ ԿՈԴ 3000 // ՏՈԿԻՈ-03'
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageType>(() => {
    const saved = localStorage.getItem('neon_soul_lang');
    return (saved as LanguageType) || 'en';
  });

  const setLanguage = (lang: LanguageType) => {
    setLanguageState(lang);
    localStorage.setItem('neon_soul_lang', lang);
  };

  const t = (key: string): string => {
    return TRANSLATIONS[language][key] || TRANSLATIONS['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
