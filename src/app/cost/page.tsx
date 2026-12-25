import Link from 'next/link';
import { GuideShell } from '@/components/guide-shell';
import { departures, formatPrice, priceCheckedAt, reviewedTours } from '@/lib/catalog';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Tour Prices & Trip Costs';
const description = 'See how Cheow Lan Lake trip costs break down: tour price, park fees, pier charges and extras that listings may leave out.';

export const metadata = { ...pageMetadata(title, description, '/cost'), title: { absolute: title } };

export default function CostPage() {
  const priced = [...reviewedTours.filter((tour) => tour.price)].sort((a, b) => (a.price?.amount ?? 0) - (b.price?.amount ?? 0));
  return (
    <GuideShell
      eyebrow="Trip costs"
      title="Cheow Lan Lake tour prices"
      lead={description}
      image="tourBoat"
      crumbs={[{ href: '/cost', label: 'Tour prices' }]}
      related={[
        { href: '/entrance-fees', label: 'Entrance fees' },
        { href: '/tours', label: 'Compare tours' },
        { href: '/tours/overnight', label: 'Overnight packages' },
      ]}
    >
      <div>
        <h2>Tour price is only one part of the cost</h2>
        <p>A listed tour price may or may not include hotel pickup, boat transfer, meals and park tickets. The amounts below are dated Viator starting prices converted to US dollars with Viator’s exchange rates, not checkout quotes. Use the entrance-fee page for official ticket sources.</p>
        {priceCheckedAt && <p className="small-note">Starting prices checked {priceCheckedAt}.</p>}
        {priced.length ? (
          <div className="station-table-wrap">
            <table className="station-table">
              <thead><tr><th>Tour</th><th>Departure</th><th>Starting price</th></tr></thead>
              <tbody>{priced.map((tour) => <tr key={tour.id}><th>{tour.title}</th><td>{departures[tour.departure]}</td><td>{formatPrice(tour.price)}</td></tr>)}</tbody>
            </table>
          </div>
        ) : <p>No reviewed starting prices are published yet.</p>}
        <p className="inline-links"><Link href="/entrance-fees">Check entrance fees</Link><Link href="/tours">Browse tours</Link></p>
      </div>
    </GuideShell>
  );
}
