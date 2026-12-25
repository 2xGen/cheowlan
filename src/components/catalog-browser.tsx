import { TourCollection } from '@/components/tour-card';
import { EmptyCatalog } from '@/components/empty-catalog';
import type { Tour } from '@/lib/catalog';
import type { CatalogFilters } from '@/lib/catalog-filters';
import { budgets, styles } from '@/lib/planner';

export function CatalogBrowser({ tours, filters, action }: { tours: readonly Tour[]; filters: CatalogFilters; action: string }) {
  return (
    <>
      <form className="catalog-filters" method="get" action={action} aria-labelledby="catalog-filters-heading">
        <h2 id="catalog-filters-heading">Find your perfect Cheow Lan Lake tour</h2>
        <label>Departure town
          <select name="departure" defaultValue={filters.departure}>
            <option value="any">Any</option>
            <option value="phuket">Phuket</option>
            <option value="krabi">Krabi</option>
            <option value="khao-lak">Khao Lak</option>
            <option value="khao-sok">Khao Sok</option>
            <option value="pier">Lake pier / Ban Ta Khun</option>
          </select>
        </label>
        <label>Trip duration
          <select name="duration" defaultValue={filters.duration}>
            <option value="any">Any</option>
            <option value="day">Day trip</option>
            <option value="overnight">Overnight</option>
            <option value="3-plus">3 days or more</option>
          </select>
        </label>
        <label>Travel style
          <select name="style" defaultValue={filters.style}>
            {Object.entries(styles).map(([id, title]) => (
              <option key={id} value={id}>{id === 'any' ? 'Any' : title}</option>
            ))}
          </select>
        </label>
        <label>Budget per person
          <select name="budget" defaultValue={filters.budget}>
            <option value="any">Any</option>
            {Object.entries(budgets).map(([id, title]) => <option key={id} value={id}>{title}</option>)}
          </select>
        </label>
        <label>Sort by
          <select name="sort" defaultValue={filters.sort}>
            <option value="recommended">Most reviewed</option>
            <option value="price">Lowest starting price</option>
            <option value="rating">Highest rating</option>
          </select>
        </label>
        <button className="button button-blue" type="submit">Update results</button>
      </form>
      <p className="catalog-count">{tours.length} tour {tours.length === 1 ? 'option' : 'options'}</p>
      {tours.length ? <TourCollection entries={tours} variant="horizontal" /> : <EmptyCatalog title="No lake tours match these filters" />}
    </>
  );
}
