import Link from 'next/link';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { GuideShell } from '@/components/guide-shell';
import { dayTrips, overnightTours } from '@/lib/catalog';
import { pageMetadata } from '@/lib/site';

const title = 'Cheow Lan Lake Day Trip vs Overnight Stay';
const description = 'Compare a Cheow Lan Lake day trip with an overnight stay. See which option fits your time, hotel base and interest in sleeping on the lake.';

export const metadata = { ...pageMetadata(title, description, '/day-trip-vs-overnight'), title: { absolute: title } };

export default function DayVsOvernightPage() {
  const sampleDays = [...dayTrips].sort((a, b) => (b.rating?.count ?? 0) - (a.rating?.count ?? 0)).slice(0, 3);
  const sampleNights = [...overnightTours].sort((a, b) => (b.rating?.count ?? 0) - (a.rating?.count ?? 0)).slice(0, 3);

  return (
    <GuideShell
      eyebrow="Trip decision"
      title="Cheow Lan Lake day trip vs overnight"
      lead={description}
      image="canoe"
      crumbs={[{ href: '/day-trip-vs-overnight', label: 'Day trip vs overnight' }]}
      related={[
        { href: '/tours/day-trips', label: 'Day trips' },
        { href: '/tours/overnight', label: 'Overnight tours' },
        { href: '/floating-bungalows', label: 'Floating bungalows' },
      ]}
      fullWidth={(
        <>
          <section>
            <h2>Day trips to compare first</h2>
            <AffiliateNote />
            <TourCollection entries={sampleDays} variant="horizontal" />
            <p className="inline-links"><Link href="/tours/day-trips">See all day trips</Link></p>
          </section>
          <section>
            <h2>Overnight packages to compare first</h2>
            <TourCollection entries={sampleNights} variant="horizontal" />
            <p className="inline-links"><Link href="/tours/overnight">See all overnight tours</Link></p>
          </section>
        </>
      )}
    >
      <div>
        <h2>Choose by the night, not by the photos</h2>
        <p>Both options put you on the water among the limestone cliffs. The useful difference is whether you sleep on the lake. If you only want a boat outing, a day trip is enough. If the floating bungalow is the reason for the trip, book an overnight package and then check the room details. One overnight listing sleeps in a land tented camp, so read the stay type before you book.</p>
        <div className="decision-grid">
          <article className="decision-card">
            <h3>Choose a day trip if</h3>
            <ul>
              <li>You need to return to Phuket, Krabi, Khao Lak or Khao Sok the same day</li>
              <li>You want boat time without changing hotels</li>
              <li>You are not planning to sleep on the lake</li>
            </ul>
            <p><Link href="/tours/day-trips">See day trips</Link></p>
          </article>
          <article className="decision-card">
            <h3>Choose overnight if</h3>
            <ul>
              <li>You want a night in a floating bungalow</li>
              <li>You can give the lake two days</li>
              <li>You will confirm cabin, bathroom and air conditioning before booking</li>
            </ul>
            <p><Link href="/tours/overnight">See overnight tours</Link></p>
          </article>
        </div>
      </div>
    </GuideShell>
  );
}
