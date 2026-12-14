import { useMemo } from 'react';
import { AsyncContent } from '../../../shared/ui';
import { getStatusLabel, useTasks } from '../../tasks'; // public API of the tasks feature only
import { calculateStats } from '../lib/calculateStats';
import { StatCards } from '../components/StatCards';
import { StatusChart } from '../components/StatusChart';
import { PriorityChart } from '../components/PriorityChart';
import { RecentTasks } from '../components/RecentTasks';

// CONTAINER: the Dashboard page.
// The dashboard has NO state of its own: it derives everything from the tasks
// that already live in the store, so the numbers can never be out of sync.
export function DashboardPageContainer() {
  const { tasks, status, error, reload } = useTasks();
  const stats = useMemo(() => calculateStats(tasks), [tasks]);
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="page">
      <h1 className="page__title">Dashboard</h1>
      <AsyncContent status={status} error={error} onRetry={reload}>
        <StatCards stats={stats} />
        <div className="grid grid--2">
          <StatusChart rows={stats.statusRows} getLabel={getStatusLabel} />
          <PriorityChart rows={stats.priorityRows} />
        </div>
        <RecentTasks tasks={recentTasks} getLabel={getStatusLabel} />
      </AsyncContent>
    </div>
  );
}
