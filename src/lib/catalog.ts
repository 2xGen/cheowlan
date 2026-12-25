import seed from '../../data/tours.json';
import published from '../../data/viator-public.json';
import priceSnapshot from '../../data/viator-prices.json';
import exchangeSnapshot from '../../data/viator-exchange-rates.json';
import catalogPhotos from '../../data/catalog-tour-photos.json';
import {
  isDayTrip,
  isFloatingStay,
  isLakeTour,
  isOvernightTour,
  type Departure,
  type Rate,
  type Tour,
} from './catalog-model';
import { tourBookingUrl } from './tour-booking';

export * from './catalog-model';

type ViatorProduct = {
  productCode: string;
  productUrl: string | null;
  duration: { fromMinutes: number | null; toMinutes: number | null } | null;
  rating: { score: number; count: number } | null;
};

type ViatorPrice = { amount: number; currency: string; unit: string };
type ExchangeRate = { sourceCurrency: string; targetCurrency: string; rate: number };

const products: Record<string, ViatorProduct | undefined> = published.products;
const { prices, checkedAt: priceDate }: { prices: Record<string, ViatorPrice | undefined>; checkedAt: string | null } = priceSnapshot;
const listingPhotos = catalogPhotos as Record<string, string>;
const usdRates = new Map(
  (exchangeSnapshot.rates as ExchangeRate[])
    .filter((entry) => entry.targetCurrency === 'USD' && Number.isFinite(entry.rate) && entry.rate > 0)
    .map((entry) => [entry.sourceCurrency, entry.rate]),
);
export const priceCheckedAt = priceDate?.slice(0, 10) ?? null;

function usdPrice(price: ViatorPrice, source: string, checked: string): Rate | null {
  if (price.unit !== 'person' && price.unit !== 'group') return null;
  const rate = usdRates.get(price.currency);
  if (!rate) return null;
  const amount = price.currency === 'USD' ? price.amount : Math.round(price.amount * rate * 100) / 100;
  return { amount, currency: 'USD', unit: price.unit, source, checked };
}

export const tours: Tour[] = (seed as Tour[])
  .filter(isLakeTour)
  .map((entry) => {
    const viator = products[entry.viatorCode];
    const price = viator ? prices[entry.viatorCode] : undefined;
    const rating = viator?.rating && viator.rating.count > 0 ? viator.rating : null;
    return {
      ...entry,
      url: tourBookingUrl(entry.url, viator?.productUrl),
      listingPhoto: listingPhotos[entry.viatorCode],
      rating,
      price: price && priceDate
        ? usdPrice(price, viator?.productUrl ?? entry.url, priceDate.slice(0, 10)) ?? entry.price
        : entry.price,
    };
  });

export const reviewedTours = tours.filter((entry) => entry.url && entry.title && entry.listingPhoto);

export function toursById(ids: readonly string[]): Tour[] {
  return ids.flatMap((id) => tours.find((entry) => entry.id === id) ?? []);
}

export function toursFrom(departure: Departure) {
  return reviewedTours.filter((entry) => entry.departure === departure);
}

export const dayTrips = reviewedTours.filter(isDayTrip);
export const overnightTours = reviewedTours.filter(isOvernightTour);
export const floatingStays = reviewedTours.filter(isFloatingStay);
export const kayakingTours = reviewedTours.filter((entry) => entry.experiences.includes('kayaking'));
export const featuredTours = [...reviewedTours].sort((a, b) => (b.rating?.count ?? 0) - (a.rating?.count ?? 0)).slice(0, 3);
