import React, { useState, useEffect } from 'react';
import ProposalGenerator from './components/ProposalGenerator';
import ProposalEditor from './components/ProposalEditor';
import ProposalHistory from './components/ProposalHistory';

const App = () => {
  const [view, setView] = useState('generator'); // generator, editor, history
  const [jobInfo, setJobInfo] = useState(null);
  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load cached job info on mount
    loadJobInfo();
  }, []);

  const loadJobInfo = async () => {
    setLoading(true);
    try {
      // First try to get from storage (cached)
      const result = await chrome.storage.local.get(['currentJobInfo']);
      
      if (result.currentJobInfo && result.currentJobInfo.title) {
        setJobInfo(result.currentJobInfo);
      } else {
        // If no cached data, extract from current tab
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (tab && isSupportedPlatform(tab.url)) {
          chrome.tabs.sendMessage(tab.id, { action: 'extractJobInfo' }, (response) => {
            if (response && response.success) {
              setJobInfo(response.data);
            }
          });
        }
      }
    } catch (error) {
      console.error('Error loading job info:', error);
    } finally {
      setLoading(false);
    }
  };

  const isSupportedPlatform = (url) => {
    return url && (
      url.includes('fiverr.com') ||
      url.includes('upwork.com') ||
      url.includes('freelancer.com')
    );
  };

  const handleProposalGenerated = (generatedProposal) => {
    setProposal(generatedProposal);
    setView('editor');
  };

  const handleBackToGenerator = () => {
    setView('generator');
    setProposal(null);
  };

  const handleViewHistory = () => {
    setView('history');
  };

  const handleBackFromHistory = () => {
    setView('generator');
  };

  const handleEditProposal = (historicalProposal) => {
    setProposal(historicalProposal);
    setView('editor');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="icon">📝</span>
            Client Proposal Generator
          </h1>
          <div className="header-actions">
            {view !== 'history' && (
              <button 
                className="btn-secondary btn-icon"
                onClick={handleViewHistory}
                title="View History"
              >
                📊 History
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="app-main">
        {view === 'generator' && (
          <ProposalGenerator
            jobInfo={jobInfo}
            loading={loading}
            onRefresh={loadJobInfo}
            onProposalGenerated={handleProposalGenerated}
          />
        )}

        {view === 'editor' && (
          <ProposalEditor
            proposal={proposal}
            jobInfo={jobInfo}
            onBack={handleBackToGenerator}
          />
        )}

        {view === 'history' && (
          <ProposalHistory
            onBack={handleBackFromHistory}
            onEdit={handleEditProposal}
          />
        )}
      </main>
    </div>
  );
};

export default App;
