// PRESENTER: four key numbers at the top of the dashboard.
export function StatCards({ stats }) {
  const cards = [
    { label: 'Total tasks', value: stats.total },
    { label: 'In progress', value: stats.inProgress },
    { label: 'Completed', value: `${stats.completionRate}%`, hint: `${stats.done} of ${stats.total}` },
    { label: 'Open high priority', value: stats.openHighPriority },
  ];

  return (
    <div className="stat-cards">
      {cards.map((card) => (
        <div key={card.label} className="stat-card">
          <p className="stat-card__label">{card.label}</p>
          <p className="stat-card__value">{card.value}</p>
          {card.hint && <p className="muted">{card.hint}</p>}
        </div>
      ))}
    </div>
  );
}
