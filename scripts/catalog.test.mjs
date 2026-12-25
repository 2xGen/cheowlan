import assert from 'node:assert/strict';
import test from 'node:test';
import { isDayTrip, isFloatingStay, isOvernightTour } from '../src/lib/catalog-model.ts';
import { pickTours, readPreferences } from '../src/lib/planner.ts';
import { filterCatalog, readCatalogFilters } from '../src/lib/catalog-filters.ts';
import { tourBookingUrl } from '../src/lib/tour-booking.ts';

const sample = {
  id: 'phuket-overnight',
  viatorCode: 'TEST1',
  title: 'Sample overnight lake tour',
  destination: 'cheow-lan-lake',
  departure: 'phuket',
  duration: '2-days',
  experiences: ['overnight', 'boat'],
  overnightLocation: 'floating-bungalow',
  accommodationType: 'unspecified',
  tourType: 'shared',
  bathroom: 'unknown',
  airConditioning: 'unknown',
  transport: ['hotel-pickup'],
  meals: ['lunch'],
  parkFees: 'unknown',
  suitability: null,
  price: { amount: 180, currency: 'USD', unit: 'person', source: 'https://www.viator.com', checked: '2026-12-25' },
  rating: { score: 4.6, count: 12 },
  url: 'https://www.viator.com/tours/example',
  supplier: 'Sample operator',
  description: 'Sample',
  confirm: 'Confirm cabin assignment.',
  image: 'bungalows',
  availability: 'unknown',
};

test('day trips and overnight stays stay distinct', () => {
  assert.equal(isDayTrip({ duration: 'full-day', overnightLocation: 'none' }), true);
  assert.equal(isOvernightTour(sample), true);
  assert.equal(isFloatingStay(sample), true);
});

test('planner reads launch preferences and falls back without inventing tours', () => {
  const preferences = readPreferences({ base: 'phuket', time: 'overnight', style: 'bungalow', budget: '100-200' });
  const result = pickTours([sample], preferences);
  assert.equal(result.exact.length, 1);
  const empty = pickTours([], preferences);
  assert.equal(empty.exact.length + empty.closestBudget.length + empty.closestLength.length + empty.closestBase.length, 0);
});

test('catalog filters keep departure and trip type separate', () => {
  const filters = readCatalogFilters({ departure: 'phuket', kind: 'overnight' });
  assert.equal(filters.duration, 'overnight');
  assert.equal(filterCatalog([sample], filters).length, 1);
  assert.equal(filterCatalog([sample], { ...filters, duration: 'day' }).length, 0);
  assert.equal(filterCatalog([sample], { ...filters, style: 'kayaking' }).length, 0);
  assert.equal(filterCatalog([sample], { ...filters, budget: '100-200' }).length, 1);
});

test('Viator booking links receive the site campaign tag', () => {
  const url = new URL(tourBookingUrl('https://www.viator.com/tours/Surat-Thani/example/d1-TEST1'));
  assert.equal(url.searchParams.get('campaign'), 'cheowlanlake');
});
