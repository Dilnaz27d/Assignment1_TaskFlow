import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card } from '../../../shared/ui';

// Colours come from CSS variables, so the chart follows the light / dark theme.
const STATUS_COLORS = {
  todo: 'var(--color-status-todo)',
  in_progress: 'var(--color-status-progress)',
  done: 'var(--color-status-done)',
};

// PRESENTER: bar chart "tasks by status".
// "rows" = [{ status: 'todo', count: 3 }, ...]; "getLabel" turns 'todo' into 'To do'.
export function StatusChart({ rows, getLabel }) {
  const data = rows.map((row) => ({ ...row, label: getLabel(row.status) }));

  return (
    <Card title="Tasks by status">
      <div className="chart">
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
            <XAxis dataKey="label" tick={{ fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
            <YAxis allowDecimals={false} tick={{ fill: 'var(--color-text-muted)' }} axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'var(--color-hover)' }} />
            <Bar dataKey="count" name="Tasks" radius={[6, 6, 0, 0]} maxBarSize={64}>
              {data.map((row) => (
                <Cell key={row.status} fill={STATUS_COLORS[row.status]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
