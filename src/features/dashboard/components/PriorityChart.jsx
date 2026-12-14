import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card } from '../../../shared/ui';

const PRIORITY_COLORS = {
  high: 'var(--color-priority-high)',
  medium: 'var(--color-priority-medium)',
  low: 'var(--color-priority-low)',
};

const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' };

// PRESENTER: donut chart "tasks by priority".
export function PriorityChart({ rows }) {
  const data = rows
    .filter((row) => row.count > 0)
    .map((row) => ({ ...row, label: PRIORITY_LABELS[row.priority] }));

  return (
    <Card title="Tasks by priority">
      <div className="chart">
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} dataKey="count" nameKey="label" innerRadius={60} outerRadius={95} paddingAngle={2} stroke="var(--color-surface)">
              {data.map((row) => (
                <Cell key={row.priority} fill={PRIORITY_COLORS[row.priority]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend itemSorter={null} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
