import { Compass } from 'lucide-react';
import { AffiliateNote, TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import { PlannerForm } from '@/components/planner-form';
import { reviewedTours } from '@/lib/catalog';
import { budgets, lengths, pickTours, readPreferences, styles, type Query } from '@/lib/planner';
import { departures } from '@/lib/catalog';
import { pageMetadata } from '@/lib/site';

const title = 'Plan your Cheow Lan Lake trip';
const description = 'Find Cheow Lan Lake experiences that suit your departure town, trip length, travel style and budget.';

export async function generateMetadata({ searchParams }: { searchParams: Promise<Query> }) {
  return pageMetadata(title, description, '/plan', Object.keys(await searchParams).length > 0);
}

export default async function PlanPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const submitted = ['base', 'time', 'style', 'budget'].some((key) => key in query);
  const preferences = readPreferences(query);
  const result = pickTours(reviewedTours, preferences);
  const groups = [
    { title: 'Matching tours', entries: result.exact, note: 'These listings match the choices you submitted.' },
    { title: 'Price to confirm', entries: result.unknownPrice, note: 'These tours match your other choices. A current per-person USD price is not listed yet.' },
    { title: 'Closest starting prices', entries: result.closestBudget, note: 'No listing matched that budget band. These are the closest priced tours for the same departure, length and style.' },
    { title: 'Closest trip length', entries: result.closestLength, note: 'No listing matched that trip length. These keep your other choices and show the nearest available duration.' },
    { title: 'Other departure towns', entries: result.closestBase, note: 'No listing matched that departure town. These keep your other choices and show the actual starting town on each card.' },
  ].filter((group) => group.entries.length);

  return (
    <div className="wrap inner-page">
      <header className="page-intro"><p className="eyebrow"><Compass size={18} /> Personal trip planner</p><h1>{title}</h1><p>{description}</p></header>
      <PlannerForm value={preferences} />
      {submitted && (
        <section className="section" id="results" aria-labelledby="results-title">
          <p className="eyebrow">Your shortlist</p>
          <h2 id="results-title">Lake trips for your plans</h2>
          <ul className="pill-list">
            <li>{preferences.base === 'any' ? 'Any departure' : departures[preferences.base]}</li>
            <li>{preferences.time === 'any' ? 'Flexible length' : lengths[preferences.time]}</li>
            <li>{styles[preferences.style]}</li>
            <li>{preferences.budget === 'any' ? 'Flexible budget' : budgets[preferences.budget]}</li>
          </ul>
          <AffiliateNote />
          {groups.length ? groups.map((group) => (
            <div className="result-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.note}</p>
              <TourCollection entries={group.entries} variant="horizontal" />
            </div>
          )) : <EmptyCatalog title="No tours match those choices" />}
        </section>
      )}
    </div>
  );
}
