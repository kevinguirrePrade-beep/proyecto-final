import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color = 'blue' }) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 border-l-4 border-${color}-500 flex items-center">
      {icon && <div className="mr-4 text-3xl">{icon}</div>}
      <div>
        <p className="text-sm text-gray-500 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;