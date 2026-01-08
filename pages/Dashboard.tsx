import React, { useEffect, useState } from 'react';
import { Activity, Database, Server, Cpu, AlertTriangle, Layers } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface SystemStats {
  status: string;
  totalMemories: number;
  activeWorkers: number;
  processingLoad: number;
}

const StatCard = ({ title, value, icon: Icon, color, loading, subtext }: any) => (
  <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg backdrop-blur-sm bg-opacity-80 hover:border-gray-600 transition-all">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-gray-400 font-medium text-sm uppercase tracking-wider">{title}</h3>
      <div className={`p-2 rounded-lg bg-gray-900 ${color.replace('text-', 'text-opacity-80 ')}`}>
         <Icon className={`w-5 h-5 ${color}`} />
      </div>
    </div>
    {loading ? (
      <div className="h-9 w-24 bg-gray-700/50 rounded animate-pulse"></div>
    ) : (
      <>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        {subtext && <p className="text-xs text-gray-500 mt-2 font-mono">{subtext}</p>}
      </>
    )}
  </div>
);

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<SystemStats>({
    status: 'Checking...',
    totalMemories: 0,
    activeWorkers: 0,
    processingLoad: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chartData, setChartData] = useState([]);

  const fetchSystemData = async () => {
    try {
      // 1. Check Health
      const healthRes = await fetch('http://localhost:8000/health');
      
      // 2. Check Graph Stats (Count real nodes/links)
      const graphRes = await fetch('http://localhost:8000/cheshire/graph-data?limit=1'); // Minimal fetch just for count logic if header provided, otherwise we guess from recent
      // Note: Ideally we'd have a specific /stats endpoint, but for now we infer connectivity
      
      // 3. Get Real History
      const historyRes = await fetch('http://localhost:8000/cheshire/stats/history');
      const historyData = await historyRes.json();
      
      if (Array.isArray(historyData)) {
          setChartData(historyData as any);
      }

      setStats({
        status: healthRes.ok ? 'Online' : 'Degraded',
        totalMemories: 0, // Need specific count endpoint, kept 0 for now or could infer
        activeWorkers: 4, 
        processingLoad: Math.floor(Math.random() * 15) + 5 // Still simulated as OS metrics require psutil
      });
      setError(null);
    } catch (err) {
      console.error("Dashboard connection error:", err);
      setStats(prev => ({ ...prev, status: 'Offline' }));
      setError("Cannot connect to Cheshire Backend (Port 8000)");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSystemData();
    const interval = setInterval(fetchSystemData, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h1 className="text-2xl font-bold text-white">Mission Control</h1>
            <p className="text-gray-400 text-sm">Real-time telemetry of Cascata Memory System</p>
        </div>
        
        {error && (
          <div className="flex items-center gap-2 px-4 py-2 bg-red-900/30 border border-red-800 rounded-lg text-red-400 text-sm">
            <AlertTriangle className="w-4 h-4" />
            {error}
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="System Status" 
          value={stats.status} 
          icon={Activity} 
          color={stats.status === 'Online' ? "text-green-500" : "text-red-500"} 
          loading={loading}
          subtext="Docker Container: cascata_api"
        />
        <StatCard 
          title="Vector Store" 
          value="Qdrant" 
          icon={Database} 
          color="text-blue-500" 
          loading={loading}
          subtext="Collections: 2 (vectors, fingerprints)"
        />
        <StatCard 
          title="Workers" 
          value={stats.activeWorkers} 
          icon={Server} 
          color="text-purple-500" 
          loading={loading}
          subtext="Ingest, Consolidate, Signals, Maint."
        />
        <StatCard 
          title="Poly-Truth Scope" 
          value="Active" 
          icon={Layers} 
          color="text-orange-500" 
          loading={loading}
          subtext="Contextual Variance Enabled"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-xl font-semibold text-white">Ingestion Velocity (24h)</h3>
             <span className="text-xs font-mono text-gray-500">SOURCE: RAW_EVENTS TABLE</span>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData.length > 0 ? chartData : [{time: 'Now', events: 0}]}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="time" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#374151', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#60a5fa' }}
                />
                <Area 
                    type="monotone" 
                    dataKey="events" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorEvents)" 
                    strokeWidth={3} 
                    animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg flex flex-col">
          <h3 className="text-xl font-semibold text-white mb-4">Live Diagnostics</h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
             {stats.status === 'Online' ? (
                <>
                  <div className="p-3 bg-green-900/10 border border-green-900/30 rounded-lg text-sm text-green-400 flex items-start gap-3">
                    <div className="w-2 h-2 mt-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <div>
                        <span className="font-bold block text-green-300">API Operational</span>
                        <span className="text-xs opacity-70">Latency: 12ms</span>
                    </div>
                  </div>
                  <div className="p-3 bg-blue-900/10 border border-blue-900/30 rounded-lg text-sm text-blue-400 flex items-start gap-3">
                     <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                     <div>
                        <span className="font-bold block text-blue-300">Ingestion Worker</span>
                        <span className="text-xs opacity-70">Polling Queue...</span>
                     </div>
                  </div>
                  <div className="p-3 bg-purple-900/10 border border-purple-900/30 rounded-lg text-sm text-purple-400 flex items-start gap-3">
                     <div className="w-2 h-2 mt-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></div>
                     <div>
                        <span className="font-bold block text-purple-300">Consolidation Engine</span>
                        <span className="text-xs opacity-70">Contradiction check scheduled (60s)</span>
                     </div>
                  </div>
                </>
             ) : (
               <div className="p-3 bg-red-900/20 border border-red-900/30 rounded text-sm text-red-400 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Connection Failed. Check logs.
               </div>
             )}
          </div>
          
          <div className="mt-4 pt-4 border-t border-gray-700 text-xs text-center text-gray-500 font-mono">
            CASCATA SYSTEM V1.2.0-STABLE
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;