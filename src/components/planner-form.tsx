import { ArrowRight, ChevronDown } from 'lucide-react';
import { budgets, lengths, styles, type Preferences } from '@/lib/planner';

const initial: Preferences = { base: 'any', time: 'any', style: 'any', budget: 'any' };

export function PlannerForm({ value = initial, home = false }: { value?: Preferences; home?: boolean }) {
  const fields = [
    { name: 'base', label: 'Departure town', options: [
      ['any', 'Khao Sok, Phuket, Krabi...'],
      ['phuket', 'Phuket'],
      ['krabi', 'Krabi & Ao Nang'],
      ['khao-lak', 'Khao Lak'],
      ['khao-sok', 'Khao Sok village'],
      ['pier', 'Lake pier / Ban Ta Khun'],
    ] },
    { name: 'time', label: 'Trip duration', options: [['any', 'Day trip or overnight'], ...Object.entries(lengths)] },
    { name: 'style', label: 'Travel style', options: Object.entries(styles).map(([id, title]) => [id, id === 'any' ? 'Select your preference' : title]) },
    { name: 'budget', label: 'Budget per person', options: [['any', 'Flexible'], ...Object.entries(budgets)] },
  ] as const;

  return (
    <section className={`planner-panel${home ? ' planner-panel-home' : ''}`} id="planner" aria-labelledby="planner-title">
      <div className="planner-heading">
        {home && <p className="eyebrow">Find your perfect lake experience</p>}
        <h2 id="planner-title">{home ? 'Find your perfect Cheow Lan Lake experience' : 'Set your trip preferences'}</h2>
        {home && <p>Where are you staying, how much time do you have, and what would you love to experience? Find lake tours that match your travel plans.</p>}
      </div>
      <form method="get" action="/plan#results" className="planner-form">
        <div className="planner-fields">
          {fields.map(({ name, label, options }) => (
            <label key={name}>
              <span id={`planner-label-${name}`}>{label}</span>
              <span className="select-shell">
                <select name={name} aria-labelledby={`planner-label-${name}`} defaultValue={value[name]}>
                  {options.map(([id, title]) => <option key={id} value={id}>{title}</option>)}
                </select>
                <ChevronDown size={16} className="select-chevron" aria-hidden="true" />
              </span>
            </label>
          ))}
        </div>
        <div className="planner-actions">
          <button type="submit" className="button planner-submit">{home ? 'Find matching experiences' : 'Show matching trips'} <ArrowRight size={17} aria-hidden="true" /></button>
          <p>{home ? 'Compare independent tour operators and check availability for your travel dates.' : 'Compare independent operators and check availability for your dates.'}</p>
        </div>
      </form>
    </section>
  );
}
