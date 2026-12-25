import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { GuideShell } from '@/components/guide-shell';
import { dayTrips } from '@/lib/catalog';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Day Trips & Boat Tours';
const description = 'Compare Cheow Lan Lake day trips and boat tours. See same-day lake outings from Phuket, Krabi, Khao Lak and Khao Sok.';

export const metadata = { ...pageMetadata(title, description, '/tours/day-trips'), title: { absolute: title } };

export default function DayTripsPage() {
  const kayaking = dayTrips.filter((tour) => tour.experiences.includes('kayaking'));
  const boatTours = dayTrips.filter((tour) => !tour.experiences.includes('kayaking'));

  return (
    <GuideShell
      eyebrow="Day trips"
      title="Cheow Lan Lake day trips"
      lead={description}
      image="limestone"
      crumbs={[{ href: '/tours', label: 'Tours' }, { href: '/tours/day-trips', label: 'Day trips' }]}
      facts={[
        { label: 'Trip type', value: 'Same-day boat outing' },
        { label: 'Overnight stay', value: 'Not included' },
        { label: 'Reviewed listings', value: `${dayTrips.length} day trips` },
      ]}
      related={[
        { href: '/tours/overnight', label: 'Overnight tours' },
        { href: '/day-trip-vs-overnight', label: 'Day trip vs overnight' },
        { href: '/from', label: 'Departure towns' },
      ]}
      fullWidth={(
        <>
          <section>
            <h2>Kayaking day trips</h2>
            <p>These day trips list kayaking as part of the lake program. Confirm whether kayaks are shared and whether the cave stop is included on your date.</p>
            <AffiliateNote />
            {kayaking.length ? <TourCollection entries={kayaking} variant="horizontal" /> : <EmptyCatalog title="No kayaking day trips match this page" />}
          </section>
          <section>
            <h2>Boat day trips</h2>
            <p>These listings focus on the longtail cruise, lunch and viewpoints. Kayaking is not listed as a confirmed activity.</p>
            {boatTours.length ? <TourCollection entries={boatTours} variant="horizontal" /> : <EmptyCatalog title="No boat-only day trips match this page" />}
          </section>
        </>
      )}
    >
      <div>
        <h2>What a lake day trip usually includes</h2>
        <p>A Cheow Lan Lake day trip is a boat outing, not a hotel stay. Most listings collect you from a town, transfer you to the Ratchaprapha pier, then spend the day on the water. Confirm pickup, lunch, park fees and the exact return time on the listing you choose. One Phuket listing combines Samet Nangshe viewpoint with a shorter lake cruise, so lake time is not the same as a dedicated boat day.</p>
      </div>
    </GuideShell>
  );
}
