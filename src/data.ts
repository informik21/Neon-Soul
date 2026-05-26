/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cocktail, ClubEvent, LoungeZone } from './types';

export const COCKTAILS: Cocktail[] = [
  {
    id: 'nectar',
    name: 'Neon Nectar',
    tag: 'SIGNATURE',
    tagLabel: 'SIGNATURE',
    description: 'Gin, elderflower, yuzu, illuminated violet dust.',
    ingredients: ['Astral Dry Gin', 'Hand-picked Elderflower Cordial', 'Yuzu Citrus Infusion', 'Shimmering Edible Magenta Glitter'],
    price: '24 ¥',
    image: '/src/assets/images/cocktail_neon_nectar_1779745377479.png',
    alcoholPct: '14.5%'
  },
  {
    id: 'sapphire',
    name: 'Cyber Sapphire',
    tag: 'STIFF',
    tagLabel: 'STIFF',
    description: 'Blue curacao, dry vermouth, activated charcoal rim.',
    ingredients: ['Glacial Cyber Vodka', 'Artisanal Blue Curacao', 'Vezzini Dry Vermouth', 'Active Coconut Charcoal Sugar Glass Rim'],
    price: '26 ¥',
    image: '/src/assets/images/cocktail_cyber_sapphire_1779745394714.png',
    alcoholPct: '19.8%'
  },
  {
    id: 'circuit',
    name: 'Smoked Circuit',
    tag: 'SMOKED',
    tagLabel: 'SMOKED',
    description: 'Bourbon, smoked cherry wood, bitters, orange peel.',
    ingredients: ['Reserve Kentucky Bourbon', 'House Cherrywood Smoked Infusion', 'Angostura Optical Bitters', 'Dehydrated Blood Orange Twist'],
    price: '28 ¥',
    image: '/src/assets/images/cocktail_smoked_circuit_1779745412238.png',
    alcoholPct: '22%'
  },
  {
    id: 'photon',
    name: 'Prism Photon',
    tag: 'LIGHT',
    tagLabel: 'REFRESHING',
    description: 'White rum, matcha-pandan syrup, lime, sparkling tonic.',
    ingredients: ['Organic White Rum', 'Sheng Matcha & Pandan Elixir', 'Fresh Squeezed Key Lime Juice', 'Mineral Tonic Spritz'],
    price: '22 ¥',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd', // Premium green glass cocktail fallback
    alcoholPct: '11.2%'
  },
  {
    id: 'hacker',
    name: 'Liquid Overdrive',
    tag: 'SWEET',
    tagLabel: 'ENERGIZING',
    description: 'Spiced liquor, cold brew reduction, condensed milk infusion.',
    ingredients: ['Premium Spiced Liquor', 'Double-Drip Cold Brew reduction', 'Creamy Sweet condensed dairy drop', 'Dust of active gold leaf'],
    price: '25 ¥',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77', // Espresso tonic fallback
    alcoholPct: '15%'
  }
];

export const EVENTS: ClubEvent[] = [
  {
    id: 'evt-1',
    date: 'FRI, 24TH',
    dateLabel: 'FRI, MAY 24',
    title: 'Synthwave Sessions',
    sub: 'DJ Kaelin / 10PM - LATE',
    timeSlot: '22:00 - 04:00',
    description: 'A dark, pulsing journey into outrun synthesizer loops and retro-futuristic basslines. Powered by immersive holographic arrays and heavy sub-bass.',
    lineup: ['DJ Kaelin (Live Set)', 'HyperPulse VJs', 'Spectral-7'],
    bgImage: '/src/assets/images/dj_after_dark_1779745429280.png'
  },
  {
    id: 'evt-2',
    date: 'SAT, 25TH',
    dateLabel: 'SAT, MAY 25',
    title: 'Neon Noir',
    sub: 'Guest DJ Set / 11PM - LATE',
    timeSlot: '23:00 - LATE',
    description: 'Industrial techno meets high-gloss cybernetic aesthetics. An atmospheric dance gathering framed by interactive violet floor-grids and laser projection tunnels.',
    lineup: ['Vexa (Berlin/Neo-Tokyo)', 'Nero Synth', 'Kôrd (A/V Integration)'],
    bgImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745' // DJ and lasers crowd
  },
  {
    id: 'evt-3',
    date: 'THU, 30TH',
    dateLabel: 'THU, MAY 30',
    title: 'Cyber Lounge Live',
    sub: 'Acoustic & Electronic Fusion / 9PM',
    timeSlot: '21:00 - 01:00',
    description: 'Intimate live performances blending analog acoustic instruments (classical cello, violin) with digital soundscapes, modular synths, and generative audio loops.',
    lineup: ['Aura & The Node (Acoustic-Electric)', 'Celesta', 'DJ Monad'],
    bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7' // Elegant live scene
  }
];

export const LOUNGE_ZONES: LoungeZone[] = [
  {
    id: 'zone-counter',
    name: 'Mixology Counter',
    description: 'Pull up a high-chair. Witness chemical synthesis firsthand and talk directly to our expert mixologists.',
    capacity: '1 - 2 Guests',
    neonColor: 'border-cyan-400 text-cyan-400',
    activeGuests: 14
  },
  {
    id: 'zone-booth',
    name: 'Cyber-Booth Alpha',
    description: 'Immersive circular leather booths bordered by private neon rings and customized light controllers.',
    capacity: '3 - 6 Guests',
    neonColor: 'border-pink-500 text-pink-500',
    activeGuests: 4
  },
  {
    id: 'zone-hologram',
    name: 'The Hologram Ring',
    description: 'Our most luxurious central seating ring, directly adjacent to active 3D neon holographic projections.',
    capacity: '2 - 4 Guests',
    neonColor: 'border-purple-500 text-purple-500',
    activeGuests: 8
  },
  {
    id: 'zone-lounge',
    name: 'Neo-Gravity Deck',
    description: 'Sleek, minimalist floating couches with private panoramic views across the glowing Neo-Tokyo metropolitan horizon.',
    capacity: '2 - 8 Guests',
    neonColor: 'border-indigo-400 text-indigo-400',
    activeGuests: 11
  }
];

export const GALLERY_PICTURES = [
  {
    id: 'g1',
    title: 'Atmospheric Vault',
    category: 'Lounge Interior',
    url: '/src/assets/images/neon_soul_hero_1779745355464.png',
    desc: 'The main sanctuary featuring high-precision cybernetic lights and bespoke neon panels.'
  },
  {
    id: 'g2',
    title: 'Glowing Elixir Synthesis',
    category: 'Special Drinks',
    url: '/src/assets/images/cocktail_cyber_sapphire_1779745394714.png',
    desc: 'Precision pouring under interactive blue LEDs.'
  },
  {
    id: 'g3',
    title: 'Synthwave Rhythm Console',
    category: 'Elite DJ Sets',
    url: '/src/assets/images/dj_after_dark_1779745429280.png',
    desc: 'Bespoke holographic decks pulsing with high-fidelity electronic beats.'
  },
  {
    id: 'g4',
    title: 'The Smoked Ritual',
    category: 'Special Drinks',
    url: '/src/assets/images/cocktail_smoked_circuit_1779745412238.png',
    desc: 'Bespoke bourbon smoked with premium cherry wood logs.'
  },
  {
    id: 'g5',
    title: 'Neon Nectar Glow',
    category: 'Special Drinks',
    url: '/src/assets/images/cocktail_neon_nectar_1779745377479.png',
    desc: 'The original Neon Nectar signature cocktail under natural neon reflection.'
  },
  {
    id: 'g6',
    title: 'Metropolitan Horizon',
    category: 'Lounge Interior',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5',
    desc: 'Scenic night skyline backdrop viewed through our floor-to-ceiling smart glass.'
  }
];
