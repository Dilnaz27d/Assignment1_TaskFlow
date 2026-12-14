import { TASK_STATUSES } from '../model/constants';

const FILTERS = [{ value: 'all', label: 'All' }, ...TASK_STATUSES];

// PRESENTER: filter buttons with a counter on each.
export function TaskFilters({ current, counts, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter tasks by status">
      {FILTERS.map((filter) => (
        <button
          key={filter.value}
          type="button"
          className={`filters__item ${current === filter.value ? 'filters__item--active' : ''}`}
          onClick={() => onChange(filter.value)}
        >
          {filter.label} <span className="filters__count">{counts[filter.value] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
