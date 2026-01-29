import React, { useState, useEffect } from 'react';

const ProposalHistory = ({ onBack, onEdit }) => {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, professional, friendly, persuasive

  useEffect(() => {
    loadProposals();
  }, []);

  const loadProposals = async () => {
    setLoading(true);
    try {
      const response = await chrome.runtime.sendMessage({ action: 'getProposals' });
      if (response.success) {
        setProposals(response.proposals);
      }
    } catch (error) {
      console.error('Error loading proposals:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (proposalId) => {
    if (!confirm('Are you sure you want to delete this proposal?')) {
      return;
    }

    try {
      const response = await chrome.runtime.sendMessage({
        action: 'deleteProposal',
        proposalId
      });

      if (response.success) {
        setProposals(proposals.filter(p => p.id !== proposalId));
      }
    } catch (error) {
      console.error('Error deleting proposal:', error);
    }
  };

  const filteredProposals = filter === 'all'
    ? proposals
    : proposals.filter(p => p.tone === filter);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading history...</p>
      </div>
    );
  }

  return (
    <div className="proposal-history">
      <div className="history-header">
        <button className="btn-back" onClick={onBack}>
          ← Back
        </button>
        <h3>Proposal History</h3>
      </div>

      <div className="history-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({proposals.length})
        </button>
        <button
          className={`filter-btn ${filter === 'professional' ? 'active' : ''}`}
          onClick={() => setFilter('professional')}
        >
          💼 Professional
        </button>
        <button
          className={`filter-btn ${filter === 'friendly' ? 'active' : ''}`}
          onClick={() => setFilter('friendly')}
        >
          😊 Friendly
        </button>
        <button
          className={`filter-btn ${filter === 'persuasive' ? 'active' : ''}`}
          onClick={() => setFilter('persuasive')}
        >
          🎯 Persuasive
        </button>
      </div>

      {filteredProposals.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No Proposals Yet</h3>
          <p>Generate and save proposals to see them here.</p>
        </div>
      ) : (
        <div className="history-list">
          {filteredProposals.map((proposal) => (
            <div key={proposal.id} className="history-item">
              <div className="history-item-header">
                <h4 className="history-item-title">
                  {proposal.jobInfo?.title || 'Untitled Proposal'}
                </h4>
                <span className="tone-badge small">{proposal.tone}</span>
              </div>
              
              <div className="history-item-meta">
                <span className="platform-badge small">
                  {proposal.jobInfo?.platform || 'Unknown'}
                </span>
                <span className="date-text">
                  {formatDate(proposal.savedAt)}
                </span>
              </div>

              <p className="history-item-preview">
                {proposal.content.substring(0, 150)}...
              </p>

              <div className="history-item-actions">
                <button
                  className="btn-small btn-primary"
                  onClick={() => onEdit(proposal)}
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn-small btn-danger"
                  onClick={() => handleDelete(proposal.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProposalHistory;
