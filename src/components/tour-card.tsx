import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Clock3, Columns3, MapPin, Star } from 'lucide-react';
import { departures, durationLabel, type Tour } from '@/lib/catalog';
import { images } from '@/lib/images';
import { isAttributedTourUrl } from '@/lib/tour-booking';
import { affiliateNote } from '@/lib/disclosure';
import styles from './tour-card.module.css';

type Variant = 'grid' | 'horizontal' | 'compact';

function TourPhoto({ entry, variant }: { entry: Tour; variant: Variant }) {
  const photo = images[entry.image];
  return (
    <figure className={styles.photo}>
      <Image src={entry.listingPhoto ?? photo.src} alt={entry.listingPhoto ? `Listing photo for ${entry.title}` : photo.alt} fill sizes={variant === 'horizontal' ? '(max-width: 700px) 100vw, 360px' : '(max-width: 560px) 100vw, 360px'} />
      {variant !== 'compact' && entry.overnightLocation === 'floating-bungalow' && <span className={styles.label}>Floating bungalow</span>}
      <figcaption className={styles.photoCredit}>{entry.listingPhoto ? 'Tour photo via Viator' : 'Illustrative stock photo'}</figcaption>
    </figure>
  );
}

export function TourCard({ entry, variant = 'grid', titleTag: Title = 'h3' }: { entry: Tour; variant?: Variant; titleTag?: 'h3' | 'h4' }) {
  const compact = variant === 'compact';
  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <TourPhoto entry={entry} variant={variant} />
      <div className={styles.body}>
        <p className={styles.location}><MapPin size={15} aria-hidden="true" />{departures[entry.departure]}</p>
        <Title className={styles.title}>{entry.title}</Title>
        {entry.rating && <p className={styles.rating}><Star size={16} aria-hidden="true" /><strong>{entry.rating.score.toFixed(1)}</strong><span>({entry.rating.count.toLocaleString('en-US')} reviews)</span><span>· Viator</span></p>}
        <p className={styles.duration}><Clock3 size={16} aria-hidden="true" />{durationLabel(entry.duration)}</p>
        {!compact && entry.supplier && <p className={styles.operator}>Operated by {entry.supplier}</p>}
        {!compact && <p className={styles.description}>{entry.description}</p>}
        {!compact && <ul className={styles.features}>
          {entry.parkFees === 'included' && <li>Park fees included</li>}
          {entry.parkFees === 'excluded' && <li>Park fees paid on site</li>}
          {entry.tourType !== 'unknown' && <li>{entry.tourType === 'private' ? 'Private tour' : 'Shared tour'}</li>}
          {entry.bathroom !== 'unknown' && <li>{entry.bathroom === 'private' ? 'Private bathroom' : 'Shared bathroom'}</li>}
          {entry.airConditioning === 'included' && <li>Air conditioning</li>}
          {entry.airConditioning === 'unavailable' && <li>Fan, no air conditioning</li>}
          {entry.transport.includes('meeting-point') && !entry.transport.includes('hotel-pickup') && <li>Meeting point, no hotel pickup</li>}
          {entry.experiences.includes('kayaking') && <li>Kayaking listed</li>}
        </ul>}
      </div>
      <div className={styles.checkout}>
        {entry.price
          ? <p className={styles.rate}><span>From</span><strong>${entry.price.amount.toLocaleString('en-US', { maximumFractionDigits: 2 })}</strong><span>USD / {entry.price.unit}</span></p>
          : <p className={styles.unknownPrice}>See current price</p>}
        <a className={styles.book} href={entry.url} target="_blank" rel="sponsored nofollow noopener noreferrer" data-tour-action={isAttributedTourUrl(entry.url) ? 'affiliate_click' : 'booking_click'}>Check availability <ArrowUpRight size={17} /></a>
        <p className={styles.bookingSource}>Booking via Viator</p>
        <Link className={styles.compare} href={`/compare?tour=${entry.id}`}><Columns3 size={16} /> Compare</Link>
      </div>
      {!compact && <details className={styles.details}>
        <summary>Before you book</summary>
        <div>
          <p><strong>Confirm:</strong> {entry.confirm}</p>
          {entry.overnightLocation !== 'none' && <p><strong>Overnight:</strong> {entry.overnightLocation === 'floating-bungalow' ? 'Floating bungalow' : entry.overnightLocation === 'land' ? 'Land-based stay' : 'Confirm the overnight location'}</p>}
        </div>
      </details>}
    </article>
  );
}

export function TourCollection({ entries, variant = 'grid' }: { entries: readonly Tour[]; variant?: Variant }) {
  return <div className={`${styles.collection} ${styles[`${variant}Collection`]}`}>{entries.map((entry) => <TourCard entry={entry} variant={variant} key={entry.id} />)}</div>;
}

export function AffiliateNote({ note = affiliateNote }: { note?: string }) {
  return <p className="affiliate-note">{note}</p>;
}
