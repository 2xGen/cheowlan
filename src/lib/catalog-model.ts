import type { ImageKey } from './images';

export const departures = {
  phuket: 'Phuket',
  krabi: 'Krabi',
  'khao-lak': 'Khao Lak',
  'khao-sok': 'Khao Sok',
  pier: 'Lake pier',
  'surat-thani': 'Surat Thani',
} as const;

export const durations = {
  'half-day': 'Half day',
  'full-day': 'Full day',
  '2-days': '2 days / 1 night',
  '3-plus': '3 days or more',
} as const;

export const experienceKinds = {
  boat: 'Boat tour',
  overnight: 'Overnight stay',
  kayaking: 'Kayaking',
  cave: 'Cave visit',
  wildlife: 'Wildlife',
} as const;

export const overnightLocations = {
  'floating-bungalow': 'Floating bungalow',
  land: 'Land-based accommodation',
  unknown: 'Overnight location to confirm',
  none: 'No overnight stay',
} as const;

export const accommodationTypes = {
  basic: 'Basic',
  superior: 'Superior',
  premium: 'Premium',
  unspecified: 'Unspecified',
} as const;

export type Departure = keyof typeof departures;
export type Duration = keyof typeof durations;
export type ExperienceKind = keyof typeof experienceKinds;
export type OvernightLocation = keyof typeof overnightLocations;
export type AccommodationType = keyof typeof accommodationTypes;
export type TourType = 'private' | 'shared' | 'unknown';
export type Bathroom = 'private' | 'shared' | 'unknown';
export type AirConditioning = 'included' | 'unavailable' | 'unknown';
export type Transport = 'hotel-pickup' | 'meeting-point' | 'boat-transfer';
export type Meal = 'lunch' | 'dinner' | 'breakfast';
export type ParkFees = 'included' | 'excluded' | 'unknown';
export type PricingUnit = 'person' | 'group';

export type Rate = {
  amount: number;
  currency: string;
  unit: PricingUnit;
  source: string;
  checked: string;
};

export type Tour = {
  id: string;
  viatorCode: string;
  title: string;
  destination: 'cheow-lan-lake';
  departure: Departure;
  duration: Duration;
  experiences: ExperienceKind[];
  overnightLocation: OvernightLocation;
  accommodationType: AccommodationType;
  tourType: TourType;
  bathroom: Bathroom;
  airConditioning: AirConditioning;
  transport: Transport[];
  meals: Meal[];
  parkFees: ParkFees;
  suitability: string | null;
  price: Rate | null;
  rating: { score: number; count: number } | null;
  url: string;
  listingPhoto?: string;
  supplier: string | null;
  description: string;
  confirm: string;
  image: ImageKey;
  availability: 'available' | 'unknown';
};

export function isLakeTour(entry: { destination?: string }): entry is Tour {
  return entry.destination === 'cheow-lan-lake';
}

export function isDayTrip(entry: Pick<Tour, 'duration' | 'overnightLocation'>) {
  return (entry.duration === 'half-day' || entry.duration === 'full-day') && entry.overnightLocation === 'none';
}

export function isOvernightTour(entry: Pick<Tour, 'duration' | 'overnightLocation'>) {
  return entry.duration === '2-days' || entry.duration === '3-plus' || entry.overnightLocation !== 'none';
}

export function isFloatingStay(entry: Pick<Tour, 'overnightLocation'>) {
  return entry.overnightLocation === 'floating-bungalow';
}

export function durationLabel(duration: Duration) {
  return durations[duration];
}

export function formatPrice(price: Rate | null) {
  if (!price) return null;
  const amount = price.amount.toLocaleString('en-US', { maximumFractionDigits: price.currency === 'THB' ? 0 : 2 });
  const symbol = price.currency === 'USD' ? '$' : price.currency === 'EUR' ? '€' : price.currency === 'THB' ? '฿' : '';
  return `${symbol}${amount} ${price.currency} / ${price.unit}`;
}
