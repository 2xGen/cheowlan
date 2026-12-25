import { departures, durations, type Departure, type Duration, type Tour } from './catalog-model.ts';

export const styles = {
  any: 'Any style',
  'day-trip': 'Day trip',
  overnight: 'Overnight tour',
  bungalow: 'Floating bungalow',
  kayaking: 'Kayaking',
} as const;

export const budgets = {
  under100: 'Under $100',
  '100-200': '$100–$200',
  '200-400': '$200–$400',
  '400-plus': '$400+',
} as const;

export const lengths = {
  day: 'Day trip',
  overnight: 'Overnight',
} as const;

export type Query = Record<string, string | string[] | undefined>;
export type Style = keyof typeof styles;
export type Budget = keyof typeof budgets;
export type Length = keyof typeof lengths;

export type Preferences = {
  base: Departure | 'any';
  time: Length | 'any';
  style: Style;
  budget: Budget | 'any';
};

const launchBases: Departure[] = ['phuket', 'krabi', 'khao-lak', 'khao-sok'];

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export function readPreferences(query: Query): Preferences {
  const base = first(query.base);
  const time = first(query.time);
  const style = first(query.style);
  const budget = first(query.budget);
  return {
    base: base && (base === 'any' || launchBases.includes(base as Departure) || base === 'pier' || base === 'surat-thani')
      ? (base as Preferences['base'])
      : 'any',
    time: time === 'day' || time === 'overnight' ? time : 'any',
    style: style && style in styles ? style as Style : 'any',
    budget: budget && budget in budgets ? budget as Budget : 'any',
  };
}

function matchesLength(entry: Tour, time: Preferences['time']) {
  if (time === 'any') return true;
  if (time === 'day') return entry.duration === 'half-day' || entry.duration === 'full-day';
  return entry.duration === '2-days' || entry.duration === '3-plus';
}

function matchesStyle(entry: Tour, style: Style) {
  if (style === 'any') return true;
  if (style === 'day-trip') return entry.duration === 'half-day' || entry.duration === 'full-day';
  if (style === 'overnight') return entry.duration === '2-days' || entry.duration === '3-plus';
  if (style === 'bungalow') return entry.overnightLocation === 'floating-bungalow';
  return entry.experiences.includes('kayaking');
}

function usdAmount(entry: Tour) {
  if (!entry.price || entry.price.currency !== 'USD' || entry.price.unit !== 'person') return null;
  return entry.price.amount;
}

function matchesBudget(entry: Tour, budget: Preferences['budget']) {
  if (budget === 'any') return true;
  const amount = usdAmount(entry);
  if (amount === null) return false;
  if (budget === 'under100') return amount < 100;
  if (budget === '100-200') return amount >= 100 && amount < 200;
  if (budget === '200-400') return amount >= 200 && amount < 400;
  return amount >= 400;
}

function budgetDistance(entry: Tour, budget: Preferences['budget']) {
  const amount = usdAmount(entry);
  if (amount === null || budget === 'any') return Number.POSITIVE_INFINITY;
  if (budget === 'under100') return Math.max(0, amount - 99);
  if (budget === '100-200') return amount < 100 ? 100 - amount : Math.max(0, amount - 199);
  if (budget === '200-400') return amount < 200 ? 200 - amount : Math.max(0, amount - 399);
  return Math.max(0, 400 - amount);
}

export function pickTours(catalog: readonly Tour[], preferences: Preferences) {
  const byBase = catalog.filter((entry) => preferences.base === 'any' || entry.departure === preferences.base);
  const byLength = byBase.filter((entry) => matchesLength(entry, preferences.time));
  const byStyle = byLength.filter((entry) => matchesStyle(entry, preferences.style));
  const exact = byStyle.filter((entry) => matchesBudget(entry, preferences.budget));
  const unknownPrice = byStyle.filter((entry) => preferences.budget !== 'any' && usdAmount(entry) === null);
  const closestBudget = exact.length || unknownPrice.length
    ? []
    : [...byStyle].filter((entry) => usdAmount(entry) !== null).sort((a, b) => budgetDistance(a, preferences.budget) - budgetDistance(b, preferences.budget)).slice(0, 3);
  const closestLength = exact.length || unknownPrice.length || closestBudget.length
    ? []
    : byBase.filter((entry) => matchesStyle(entry, preferences.style)).slice(0, 3);
  const closestBase = exact.length || unknownPrice.length || closestBudget.length || closestLength.length
    ? []
    : catalog.filter((entry) => matchesLength(entry, preferences.time) && matchesStyle(entry, preferences.style)).slice(0, 3);

  return { exact, unknownPrice, closestBudget, closestLength, closestBase };
}

export function comparisonIds(query: Query, known: readonly string[], fallback: readonly string[]) {
  const raw = query.tour;
  const values = (Array.isArray(raw) ? raw : raw ? [raw] : []).filter((id) => known.includes(id));
  const unique = [...new Set(values)].slice(0, 3);
  return unique.length ? unique : fallback.slice(0, 3);
}

export { departures, durations };
export type { Duration };
