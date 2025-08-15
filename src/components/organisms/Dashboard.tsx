import React from 'react';
import { StatCard } from '../molecules';
import { TaskStats } from '@/lib/types';

interface DashboardProps {
  stats: TaskStats;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <StatCard
        title="Total Tasks"
        value={stats.total}
        icon={<span className="text-blue-600 text-xl">📝</span>}
        color="bg-blue-100"
      />
      <StatCard
        title="Completed"
        value={stats.completed}
        icon={<span className="text-green-600 text-xl">✅</span>}
        color="bg-green-100"
      />
      <StatCard
        title="Pending"
        value={stats.pending}
        icon={<span className="text-yellow-600 text-xl">⏳</span>}
        color="bg-yellow-100"
      />
      <StatCard
        title="Urgent"
        value={stats.urgent}
        icon={<span className="text-red-600 text-xl">🚨</span>}
        color="bg-red-100"
      />
    </div>
  );
};