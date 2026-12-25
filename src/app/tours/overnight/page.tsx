import Link from 'next/link';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { GuideShell } from '@/components/guide-shell';
import { overnightTours } from '@/lib/catalog';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Overnight Tours & Floating Bungalow Stays';
const description = 'Compare complete Cheow Lan Lake overnight tour packages, including guided 2 days 1 night trips and floating bungalow stays.';

export const metadata = { ...pageMetadata(title, description, '/tours/overnight'), title: { absolute: title } };

export default function OvernightPage() {
  const floating = overnightTours.filter((tour) => tour.overnightLocation === 'floating-bungalow');
  const land = overnightTours.filter((tour) => tour.overnightLocation !== 'floating-bungalow');

  return (
    <GuideShell
      eyebrow="Overnight tours"
      title="Cheow Lan Lake overnight tours"
      lead={description}
      image="tourBoat"
      crumbs={[{ href: '/tours', label: 'Tours' }, { href: '/tours/overnight', label: 'Overnight' }]}
      facts={[
        { label: 'Trip type', value: 'Guided overnight package' },
        { label: 'Typical length', value: '2 days / 1 night' },
        { label: 'Reviewed listings', value: `${overnightTours.length} overnight packages` },
      ]}
      related={[
        { href: '/floating-bungalows', label: 'Floating bungalows' },
        { href: '/day-trip-vs-overnight', label: 'Day trip vs overnight' },
        { href: '/tours/day-trips', label: 'Day trips' },
      ]}
      fullWidth={(
        <>
          <section>
            <h2>Floating bungalow packages</h2>
            <AffiliateNote />
            {floating.length ? <TourCollection entries={floating} variant="horizontal" /> : <EmptyCatalog title="No floating-bungalow packages match this page" />}
          </section>
          {land.length > 0 && (
            <section>
              <h2>Overnight tours that sleep on land</h2>
              <p>These packages visit Cheow Lan Lake but the overnight is not a floating bungalow. Check the stay type before you book if sleeping on the water is the point of the trip.</p>
              <TourCollection entries={land} variant="horizontal" />
            </section>
          )}
        </>
      )}
    >
      <div>
        <h2>Packages, not just a room</h2>
        <p>This page compares complete guided overnight packages: transfer, boat, meals, activities and the night itself. Cabin assignment, bathroom type and air-conditioning hours are listing details, not assumptions. Two Ban Ta Khun packages start at the operator office rather than with hotel pickup. If you already know you want to stay on the lake and mainly need to compare rooms, use the <Link href="/floating-bungalows">floating bungalows</Link> page.</p>
      </div>
    </GuideShell>
  );
}
