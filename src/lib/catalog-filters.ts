import { isDayTrip, isFloatingStay, isOvernightTour, type Departure, type Tour } from './catalog-model.ts';
import { budgets, styles, type Budget, type Query, type Style } from './planner.ts';

export type CatalogDuration = 'any' | 'day' | 'overnight' | '3-plus';

export type CatalogFilters = {
  departure: Departure | 'any';
  duration: CatalogDuration;
  style: Style;
  budget: Budget | 'any';
  sort: 'recommended' | 'price' | 'rating';
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function readDuration(query: Query): CatalogDuration {
  const value = first(query.duration) ?? first(query.kind);
  return value === 'day' || value === 'overnight' || value === '3-plus' ? value : 'any';
}

function usdAmount(entry: Tour) {
  if (!entry.price || entry.price.currency !== 'USD' || entry.price.unit !== 'person') return null;
  return entry.price.amount;
}

function matchesDuration(entry: Tour, duration: CatalogDuration) {
  if (duration === 'any') return true;
  if (duration === 'day') return isDayTrip(entry);
  if (duration === '3-plus') return entry.duration === '3-plus';
  return isOvernightTour(entry);
}

function matchesStyle(entry: Tour, style: Style) {
  if (style === 'any') return true;
  if (style === 'day-trip') return isDayTrip(entry);
  if (style === 'overnight') return isOvernightTour(entry);
  if (style === 'bungalow') return isFloatingStay(entry);
  return entry.experiences.includes('kayaking');
}

function matchesBudget(entry: Tour, budget: CatalogFilters['budget']) {
  if (budget === 'any') return true;
  const amount = usdAmount(entry);
  if (amount === null) return false;
  if (budget === 'under100') return amount < 100;
  if (budget === '100-200') return amount >= 100 && amount < 200;
  if (budget === '200-400') return amount >= 200 && amount < 400;
  return amount >= 400;
}

export function readCatalogFilters(query: Query): CatalogFilters {
  const departure = first(query.departure);
  const style = first(query.style);
  const budget = first(query.budget);
  const sort = first(query.sort);
  return {
    departure: departure === 'phuket' || departure === 'krabi' || departure === 'khao-lak' || departure === 'khao-sok' || departure === 'pier' ? departure : 'any',
    duration: readDuration(query),
    style: style && style in styles ? style as Style : 'any',
    budget: budget && budget in budgets ? budget as Budget : 'any',
    sort: sort === 'price' || sort === 'rating' ? sort : 'recommended',
  };
}

export function filterCatalog(catalog: readonly Tour[], filters: CatalogFilters) {
  const filtered = catalog.filter((entry) => {
    if (filters.departure !== 'any' && entry.departure !== filters.departure) return false;
    if (!matchesDuration(entry, filters.duration)) return false;
    if (!matchesStyle(entry, filters.style)) return false;
    if (!matchesBudget(entry, filters.budget)) return false;
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'price') {
      return (a.price?.amount ?? Number.POSITIVE_INFINITY) - (b.price?.amount ?? Number.POSITIVE_INFINITY);
    }
    if (filters.sort === 'rating') {
      return (b.rating?.score ?? 0) - (a.rating?.score ?? 0);
    }
    return (b.rating?.count ?? 0) - (a.rating?.count ?? 0);
  });
}

export function catalogSearchParams(query: Query) {
  return Object.keys(query).length > 0;
}
