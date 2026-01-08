import React, { useEffect, useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';

// Simple force-simulation-like visualization placeholder
const VectorExplorer: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [nodes, setNodes] = useState<any[]>([]);

  // Mock data fetch - In prod, connect to /cheshire/graph-data
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
        const mockNodes = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            x: Math.random() * 800,
            y: Math.random() * 600,
            type: i % 3 === 0 ? 'actor' : 'concept'
        }));
        setNodes(mockNodes);
        setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Knowledge Graph Explorer</h1>
        <div className="flex gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                <input 
                    type="text" 
                    placeholder="Search concepts..." 
                    className="bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-primary-500"
                />
            </div>
            <button className="p-2 bg-gray-800 rounded-lg border border-gray-700 hover:bg-gray-700">
                <RefreshCw className="w-4 h-4 text-gray-300" />
            </button>
        </div>
      </div>

      <div className="flex-1 bg-gray-900 rounded-lg border border-gray-800 relative overflow-hidden">
        {loading ? (
            <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                Loading Semantic Topology...
            </div>
        ) : (
            <svg className="w-full h-full">
                {/* Mock Edges */}
                {nodes.map((node, i) => (
                    i < nodes.length - 1 && (
                        <line 
                            key={`edge-${i}`}
                            x1={node.x} 
                            y1={node.y} 
                            x2={nodes[i+1].x} 
                            y2={nodes[i+1].y} 
                            stroke="#334155" 
                            strokeWidth="1"
                            opacity="0.5"
                        />
                    )
                ))}
                
                {/* Mock Nodes */}
                {nodes.map((node, i) => (
                    <g key={i}>
                        <circle 
                            cx={node.x} 
                            cy={node.y} 
                            r={node.type === 'actor' ? 8 : 4} 
                            fill={node.type === 'actor' ? '#3b82f6' : '#94a3b8'}
                            className="transition-all duration-300 hover:r-6 cursor-pointer"
                        />
                        <text 
                            x={node.x + 12} 
                            y={node.y + 4} 
                            fill="#64748b" 
                            fontSize="10"
                            className="pointer-events-none select-none"
                        >
                            {node.type === 'actor' ? `Actor ${i}` : `Fact ${i}`}
                        </text>
                    </g>
                ))}
            </svg>
        )}
        
        <div className="absolute bottom-4 right-4 bg-gray-900/90 p-4 rounded-lg border border-gray-800 text-xs">
            <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-gray-300">Actors</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-400"></div>
                <span className="text-gray-300">Atomic Facts</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VectorExplorer;