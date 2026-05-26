/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Cocktail {
  id: string;
  name: string;
  tag: 'SIGNATURE' | 'STIFF' | 'SMOKED' | 'LIGHT' | 'SWEET';
  tagLabel: string;
  description: string;
  ingredients: string[];
  price: string;
  image: string;
  alcoholPct: string;
}

export interface ClubEvent {
  id: string;
  date: string;
  dateLabel: string;
  title: string;
  sub: string;
  timeSlot: string;
  description: string;
  lineup: string[];
  bgImage?: string;
}

export interface Reservation {
  id: string;
  name: string;
  guestsCount: number;
  date: string;
  time: string;
  zoneId: string;
  zoneName: string;
  specialDrinkId?: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface CustomCocktail {
  baseSpirit: string;
  additive: string;
  profile: string;
  colorHex: string;
  synthesizedName: string;
  customDescription: string;
}

export interface LoungeZone {
  id: string;
  name: string;
  description: string;
  capacity: string;
  neonColor: string;
  activeGuests: number;
}
