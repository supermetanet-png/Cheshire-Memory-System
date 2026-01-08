import React from 'react';
import { Activity, Database, Server, Cpu } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }: any) => (
  <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-400 font-medium">{title}</h3>
      <Icon className={`w-5 h-5 ${color}`} />
    </div>
    <p className="text-3xl font-bold text-white">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-white mb-8">System Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="System Status" value="Optimal" icon={Activity} color="text-green-500" />
        <StatCard title="Total Memories" value="12,403" icon={Database} color="text-blue-500" />
        <StatCard title="Active Workers" value="4" icon={Server} color="text-purple-500" />
        <StatCard title="Processing Load" value="12%" icon={Cpu} color="text-orange-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Ingestion Throughput</h3>
          <div className="h-64 flex items-center justify-center text-gray-500">
            [Chart Placeholder - Requires Recharts]
          </div>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Alerts</h3>
          <div className="space-y-4">
            <div className="p-3 bg-gray-900/50 border border-green-900/30 rounded text-sm text-green-400">
              Worker #1 successfully processed batch 8922
            </div>
             <div className="p-3 bg-gray-900/50 border border-blue-900/30 rounded text-sm text-blue-400">
              New semantic cluster created: "Pizza Preferences"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;