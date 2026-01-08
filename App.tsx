import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import IngestionStream from './pages/IngestionStream';
import VectorExplorer from './pages/VectorExplorer';
import Login from './pages/Login';
import { Page } from './types';

const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(localStorage.getItem('cascata_token'));
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);

  useEffect(() => {
    // Basic session persistence check
    const stored = localStorage.getItem('cascata_token');
    if (stored) setToken(stored);
  }, []);

  const handleLogin = (newToken: string) => {
    localStorage.setItem('cascata_token', newToken);
    setToken(newToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('cascata_token');
    setToken(null);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard />;
      case Page.INGESTION:
        return <IngestionStream />;
      case Page.EXPLORER:
        return <VectorExplorer />;
      case Page.SETTINGS:
        return (
          <div className="p-8 flex flex-col h-full text-white">
            <h2 className="text-2xl font-bold mb-6">Settings</h2>
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
               <div className="flex justify-between items-center">
                  <p className="text-gray-400">Current Session Active</p>
                  <button onClick={handleLogout} className="text-red-400 hover:text-red-300 text-sm">
                    Terminate Session
                  </button>
               </div>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-950 text-white font-sans overflow-hidden">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 h-full overflow-y-auto bg-gray-900">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;