import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Search, RefreshCw, Loader2, Share2, ZoomIn, ZoomOut } from 'lucide-react';

interface Node extends d3.SimulationNodeDatum {
  id: string;
  group: 'actor' | 'concept';
  label: string;
  radius: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  source: string | Node;
  target: string | Node;
  label: string;
  value: number;
}

const VectorExplorer: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [loading, setLoading] = useState(true);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);
  const [zoom, setZoom] = useState(1);

  const fetchGraph = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/cheshire/graph-data?limit=150');
      const data = await res.json();
      setNodes(data.nodes.map((n: any) => ({ ...n }))); // Clone to avoid mutation issues
      setLinks(data.links.map((l: any) => ({ ...l })));
    } catch (e) {
      console.error("Failed to fetch graph topology", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGraph();
  }, []);

  useEffect(() => {
    if (!svgRef.current || nodes.length === 0) return;

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    // Clear previous
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr("viewBox", [0, 0, width, height])
      .call(d3.zoom().on("zoom", (event) => {
         g.attr("transform", event.transform);
      }) as any);

    const g = svg.append("g");

    // Force Simulation
    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collide", d3.forceCollide().radius((d: any) => d.radius + 5));

    // Links (Lines)
    const link = g.append("g")
      .attr("stroke", "#334155")
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", (d) => Math.sqrt(d.value) * 2);

    // Link Labels
    const linkText = g.append("g")
        .selectAll("text")
        .data(links)
        .join("text")
        .text((d) => d.label)
        .attr("font-size", 8)
        .attr("fill", "#64748b")
        .attr("text-anchor", "middle");

    // Nodes (Circles)
    const node = g.append("g")
      .selectAll("circle")
      .data(nodes)
      .join("circle")
      .attr("r", (d) => d.radius)
      .attr("fill", (d) => d.group === 'actor' ? '#3b82f6' : '#94a3b8')
      .attr("stroke", "#1e293b")
      .attr("stroke-width", 1.5)
      .call(drag(simulation) as any);

    // Node Labels
    const text = g.append("g")
      .selectAll("text")
      .data(nodes)
      .join("text")
      .text((d) => d.label)
      .attr("font-size", 10)
      .attr("fill", "#e2e8f0")
      .attr("dx", 12)
      .attr("dy", 4);

    simulation.on("tick", () => {
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      linkText
        .attr("x", (d: any) => (d.source.x + d.target.x) / 2)
        .attr("y", (d: any) => (d.source.y + d.target.y) / 2);

      node
        .attr("cx", (d: any) => d.x)
        .attr("cy", (d: any) => d.y);

      text
        .attr("x", (d: any) => d.x)
        .attr("y", (d: any) => d.y);
    });

    function drag(simulation: any) {
      function dragstarted(event: any) {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        event.subject.fx = event.subject.x;
        event.subject.fy = event.subject.y;
      }
      
      function dragged(event: any) {
        event.subject.fx = event.x;
        event.subject.fy = event.y;
      }
      
      function dragended(event: any) {
        if (!event.active) simulation.alphaTarget(0);
        event.subject.fx = null;
        event.subject.fy = null;
      }
      
      return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
    }

  }, [nodes, links]);

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Share2 className="w-6 h-6 text-blue-500"/>
                Neural Topology
            </h1>
            <p className="text-gray-400 text-sm">Real-time visualization of Atomic Facts & Actors</p>
        </div>
        
        <div className="flex gap-3">
            <button 
                onClick={fetchGraph} 
                className="p-2 bg-gray-800 rounded-lg border border-gray-700 hover:bg-gray-700 transition-colors"
                title="Refresh Graph"
            >
                {loading ? <Loader2 className="w-4 h-4 text-blue-400 animate-spin" /> : <RefreshCw className="w-4 h-4 text-gray-300" />}
            </button>
        </div>
      </div>

      <div className="flex-1 bg-slate-950 rounded-xl border border-gray-800 relative overflow-hidden shadow-inner">
        {nodes.length === 0 && !loading && (
             <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500">
                <Share2 className="w-12 h-12 mb-4 opacity-20" />
                <p>No memory nodes found in this sector.</p>
                <p className="text-xs">Ingest data to visualize the graph.</p>
            </div>
        )}
        
        <svg ref={svgRef} className="w-full h-full cursor-move"></svg>
        
        <div className="absolute bottom-6 right-6 bg-gray-900/90 backdrop-blur border border-gray-800 p-4 rounded-lg shadow-xl text-xs">
            <h4 className="text-gray-400 font-bold mb-2 uppercase tracking-wider">Legend</h4>
            <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-blue-500 border border-blue-400"></div>
                <span className="text-gray-200">Actor (Source)</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-slate-400 border border-slate-300"></div>
                <span className="text-gray-200">Concept / Object</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="h-0.5 w-6 bg-slate-500"></div>
                <span className="text-gray-400">Predicate Edge</span>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-700 text-right text-gray-500">
                Nodes: <span className="text-white font-mono">{nodes.length}</span> | Links: <span className="text-white font-mono">{links.length}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default VectorExplorer;