import { Columns3 } from 'lucide-react';
import { ComparePicker } from '@/components/compare-picker';
import { AffiliateNote, TourCard } from '@/components/tour-card';
import { departures, durationLabel, reviewedTours } from '@/lib/catalog';
import { comparisonIds, type Query } from '@/lib/planner';
import { pageMetadata } from '@/lib/site';

const title = 'Compare Cheow Lan Lake tours';
const description = 'Compare up to three Cheow Lan Lake tours side by side: departure, duration, overnight stay and starting cost.';

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return pageMetadata(title, description, '/compare', Object.keys(await searchParams).length > 0);
}

export default async function ComparePage({ searchParams }: { searchParams: Promise<Query> }) {
  const selectedIds = comparisonIds(await searchParams, reviewedTours.map(({ id }) => id), reviewedTours.map(({ id }) => id));
  const selected = selectedIds.flatMap((id) => reviewedTours.find((entry) => entry.id === id) ?? []);
  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow"><Columns3 size={18} /> Side by side</p><h1>{title}</h1><p>{description}</p></header>
      <ComparePicker key={selectedIds.join(',')} initial={selectedIds} options={reviewedTours.map(({ id, title, departure }) => ({ id, title, origin: departures[departure] }))} />
      {selected.length > 0 && (
        <section id="comparison" className="section" aria-labelledby="comparison-title">
          <h2 id="comparison-title">Trip details</h2>
          <AffiliateNote />
          <div className="comparison-grid">
            {selected.map((entry) => (
              <div className="comparison-card" key={entry.id}>
                <TourCard entry={entry} variant="compact" />
                <div className="comparison-body">
                  <dl>
                    <div><dt>Departure</dt><dd>{departures[entry.departure]}</dd></div>
                    <div><dt>Duration</dt><dd>{durationLabel(entry.duration)}</dd></div>
                    <div><dt>Overnight</dt><dd>{entry.overnightLocation === 'none' ? 'No overnight stay' : entry.overnightLocation === 'floating-bungalow' ? 'Floating bungalow' : entry.overnightLocation === 'land' ? 'Land-based stay' : 'Confirm the overnight location'}</dd></div>
                    <div><dt>Confirm</dt><dd>{entry.confirm}</dd></div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
