import React from 'react';
import { Terminal } from 'lucide-react';

const IngestionStream: React.FC = () => {
  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Live Ingestion Stream</h1>
        <div className="flex items-center gap-2 text-green-400 text-sm">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Connected via WebSocket
        </div>
      </div>

      <div className="flex-1 bg-slate-950 rounded-lg border border-gray-800 p-4 font-mono text-sm overflow-y-auto">
        <div className="text-gray-500 mb-2">// Listening for incoming webhooks...</div>
        <div className="space-y-2">
          <div className="flex gap-4 text-green-400">
            <span className="text-gray-600">[10:42:12]</span>
            <span>POST /ingest - WhatsApp - from:551199999999</span>
          </div>
          <div className="flex gap-4 text-blue-400">
             <span className="text-gray-600">[10:42:13]</span>
             <span>Processing: Generating Hash... OK</span>
          </div>
          <div className="flex gap-4 text-purple-400">
             <span className="text-gray-600">[10:42:14]</span>
             <span>Worker: Embedding generated (768 dim)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngestionStream;