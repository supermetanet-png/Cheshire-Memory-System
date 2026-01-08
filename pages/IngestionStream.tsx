import React, { useEffect, useState, useRef } from 'react';
import { Terminal, RefreshCw, Radio } from 'lucide-react';

interface LogEntry {
  id: string;
  platform: string;
  type: string;
  timestamp: string;
  stage: string;
  actor: string;
}

const IngestionStream: React.FC = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isLive, setIsLive] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  const fetchLogs = async () => {
    try {
      const res = await fetch('http://localhost:8000/cheshire/activity-logs?limit=50');
      const data = await res.json();
      // Reverse to show newest at bottom like a terminal
      setLogs(data.reverse());
    } catch (e) {
      console.error("Log Stream Error", e);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(() => {
        if (isLive) fetchLogs();
    }, 2000);
    return () => clearInterval(interval);
  }, [isLive]);

  useEffect(() => {
    if (isLive) {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const getColor = (stage: string) => {
    switch(stage) {
        case 'pending': return 'text-yellow-400';
        case 'embedded': return 'text-blue-400';
        case 'clustered': return 'text-purple-400';
        case 'completed': return 'text-green-400';
        case 'skipped': return 'text-gray-500';
        default: return 'text-white';
    }
  };

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                <Terminal className="w-6 h-6 text-green-500"/>
                Ingestion Stream
            </h1>
            <p className="text-gray-400 text-sm font-mono mt-1">
                tail -f /dev/mem/raw_events | grep "processed"
            </p>
        </div>
        <div className="flex items-center gap-4">
            <button 
                onClick={() => setIsLive(!isLive)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${isLive ? 'bg-green-900/30 text-green-400 border border-green-800' : 'bg-gray-800 text-gray-400 border border-gray-700'}`}
            >
                <span className={`w-2 h-2 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></span>
                {isLive ? 'LIVE CAPTURE' : 'PAUSED'}
            </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 rounded-xl border border-gray-800 p-6 font-mono text-sm overflow-y-auto shadow-2xl">
        {logs.length === 0 && (
            <div className="text-gray-600 italic">Waiting for incoming signals...</div>
        )}
        
        <div className="space-y-1.5">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-4 border-b border-gray-900/50 pb-1 hover:bg-gray-900/30 transition-colors">
                <span className="text-gray-600 min-w-[80px] select-none">[{log.timestamp}]</span>
                <span className={`font-bold min-w-[100px] ${log.platform === 'whatsapp' ? 'text-green-600' : 'text-pink-600'}`}>
                    {log.platform.toUpperCase()}
                </span>
                <span className="text-blue-300 min-w-[120px]">{log.actor}</span>
                <span className="text-gray-400 flex-1 truncate">Event: {log.type}</span>
                <span className={`min-w-[100px] text-right font-medium ${getColor(log.stage)}`}>
                    {log.stage.toUpperCase()}
                </span>
            </div>
          ))}
          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
};

export default IngestionStream;