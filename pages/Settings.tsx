import React, { useState } from 'react';
import { Save, Server, Shield, Database, Cpu, Zap, DollarSign } from 'lucide-react';

const ModelCard = ({ title, description, active, locked, type, icon: Icon }: any) => (
  <div className={`p-4 rounded-lg border ${active ? 'bg-blue-900/20 border-blue-500' : 'bg-gray-800 border-gray-700'} ${locked ? 'opacity-75' : 'cursor-pointer hover:border-blue-400'} transition-all`}>
    <div className="flex justify-between items-start mb-2">
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${active ? 'text-blue-400' : 'text-gray-400'}`} />
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      {locked && (
        <div title="System Locked (High Fidelity Required)">
          <Shield className="w-4 h-4 text-yellow-500" />
        </div>
      )}
      {active && !locked && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>}
    </div>
    <p className="text-sm text-gray-400 mb-3">{description}</p>
    <div className="flex items-center gap-2 text-xs font-mono">
      <span className="bg-gray-900 px-2 py-1 rounded text-gray-300">{type}</span>
      {locked && <span className="text-yellow-500 flex items-center gap-1"><Zap className="w-3 h-3" /> High Fidelity</span>}
    </div>
  </div>
);

const Settings: React.FC = () => {
  const [extractionProvider, setExtractionProvider] = useState('groq');
  const [chatProvider, setChatProvider] = useState('openai');

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h1 className="text-2xl font-bold text-white mb-1">System Configuration</h1>
           <p className="text-gray-400">Manage AI Providers & Model Architecture</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="space-y-8">
        {/* SECTION 1: DIMENSIONADOR (Locked) */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-white">1. Dimensional Embeddings (The Core)</h2>
          </div>
          <p className="text-gray-400 text-sm mb-4 bg-blue-900/10 border border-blue-900/30 p-3 rounded">
            The embedding engine determines the mathematical space of memories. To ensure <span className="text-blue-400 font-bold">Error &lt; 0.01%</span> and high fidelity, this is locked to the industry standard.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ModelCard 
              title="OpenAI text-embedding-3-small"
              description="High-performance 1536d -> 768d dimensional vectorization."
              active={true}
              locked={true}
              type="Vector Engine"
              icon={Server}
            />
          </div>
        </section>

        {/* SECTION 2: EXTRACTION ENGINE (Cost Optimization) */}
        <section>
           <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-5 h-5 text-purple-500" />
            <h2 className="text-xl font-semibold text-white">2. Fact Extraction (Ingestion Layer)</h2>
          </div>
           <p className="text-gray-400 text-sm mb-4">
            Responsible for reading raw text and extracting "Poly-Truth" scoped facts. Using SLMs (Small Language Models) here reduces costs by 90% without losing quality.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div onClick={() => setExtractionProvider('groq')}>
                <ModelCard 
                title="Llama-3-8B (via Groq)"
                description="Ultra-fast inference (800+ tokens/s). Extremely low cost."
                active={extractionProvider === 'groq'}
                locked={false}
                type="SLM / Economy"
                icon={Zap}
                />
            </div>
            <div onClick={() => setExtractionProvider('openai')}>
                <ModelCard 
                title="GPT-3.5 Turbo"
                description="Reliable, standard extraction. Moderate cost."
                active={extractionProvider === 'openai'}
                locked={false}
                type="LLM / Standard"
                icon={Server}
                />
            </div>
            <div onClick={() => setExtractionProvider('local')}>
                <ModelCard 
                title="Local Mistral/Ollama"
                description="Run on your own GPU. Zero marginal cost."
                active={extractionProvider === 'local'}
                locked={false}
                type="Local / Private"
                icon={Shield}
                />
            </div>
          </div>
        </section>

        {/* SECTION 3: CHAT ENGINE (User Choice) */}
        <section>
           <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-green-500" />
            <h2 className="text-xl font-semibold text-white">3. Conversational Agent (Output)</h2>
          </div>
           <p className="text-gray-400 text-sm mb-4">
            The model that interacts with the final user. Choose based on personality or budget.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div onClick={() => setChatProvider('openai')}>
                <ModelCard 
                title="GPT-4 Turbo"
                description="Highest reasoning capability. Best for complex tasks."
                active={chatProvider === 'openai'}
                locked={false}
                type="Premium"
                icon={Server}
                />
            </div>
            <div onClick={() => setChatProvider('groq')}>
                <ModelCard 
                title="Llama-3-70B (Groq)"
                description="Near GPT-4 performance at blazing speeds."
                active={chatProvider === 'groq'}
                locked={false}
                type="Speed"
                icon={Zap}
                />
            </div>
             <div onClick={() => setChatProvider('gemini')}>
                <ModelCard 
                title="Gemini 1.5 Pro"
                description="Huge context window. Great for long document analysis."
                active={chatProvider === 'gemini'}
                locked={false}
                type="Context"
                icon={Server}
                />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Settings;