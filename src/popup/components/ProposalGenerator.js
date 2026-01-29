import React, { useState } from 'react';
import { generateProposal } from '../../utils/proposalGenerator';

const ProposalGenerator = ({ jobInfo, loading, onRefresh, onProposalGenerated }) => {
  const [tone, setTone] = useState('professional');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);

  const tones = [
    { 
      value: 'professional', 
      label: 'Professional', 
      icon: '💼',
      description: 'Formal and business-oriented'
    },
    { 
      value: 'friendly', 
      label: 'Friendly', 
      icon: '😊',
      description: 'Warm and approachable'
    },
    { 
      value: 'persuasive', 
      label: 'Persuasive', 
      icon: '🎯',
      description: 'Compelling and confident'
    }
  ];

  const handleGenerate = async () => {
    if (!jobInfo || !jobInfo.title) {
      setError('No job information detected. Please navigate to a job posting.');
      return;
    }

    setGenerating(true);
    setError(null);

    try {
      const proposal = await generateProposal(jobInfo, tone);
      onProposalGenerated(proposal);
    } catch (err) {
      setError('Failed to generate proposal. Please try again.');
      console.error('Generation error:', err);
    } finally {
      setGenerating(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading job information...</p>
      </div>
    );
  }

  if (!jobInfo || !jobInfo.title) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>No Job Detected</h3>
        <p>Navigate to a job posting on Fiverr, Upwork, or Freelancer to generate a proposal.</p>
        <button className="btn-primary" onClick={onRefresh}>
          Refresh
        </button>
      </div>
    );
  }

  return (
    <div className="proposal-generator">
      <div className="job-info-card">
        <div className="job-header">
          <span className="platform-badge">{jobInfo.platform}</span>
          <h3 className="job-title">{jobInfo.title}</h3>
        </div>
        
        {jobInfo.description && (
          <p className="job-description">
            {jobInfo.description.substring(0, 200)}
            {jobInfo.description.length > 200 ? '...' : ''}
          </p>
        )}

        <div className="job-details">
          {jobInfo.budget && (
            <div className="detail-item">
              <span className="detail-icon">💰</span>
              <span className="detail-text">{jobInfo.budget}</span>
            </div>
          )}
          {jobInfo.requirements && jobInfo.requirements.length > 0 && (
            <div className="detail-item">
              <span className="detail-icon">🏷️</span>
              <span className="detail-text">
                {jobInfo.requirements.slice(0, 3).join(', ')}
                {jobInfo.requirements.length > 3 ? '...' : ''}
              </span>
            </div>
          )}
        </div>

        {jobInfo.painPoints && jobInfo.painPoints.length > 0 && (
          <div className="pain-points">
            <h4>Detected Pain Points:</h4>
            <ul>
              {jobInfo.painPoints.slice(0, 3).map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="tone-selector">
        <h4>Select Tone:</h4>
        <div className="tone-options">
          {tones.map((t) => (
            <button
              key={t.value}
              className={`tone-option ${tone === t.value ? 'active' : ''}`}
              onClick={() => setTone(t.value)}
            >
              <span className="tone-icon">{t.icon}</span>
              <div className="tone-info">
                <span className="tone-label">{t.label}</span>
                <span className="tone-description">{t.description}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <button
        className="btn-primary btn-large"
        onClick={handleGenerate}
        disabled={generating}
      >
        {generating ? (
          <>
            <span className="spinner-small"></span>
            Generating Proposal...
          </>
        ) : (
          <>
            <span>✨</span>
            Generate Proposal
          </>
        )}
      </button>
    </div>
  );
};

export default ProposalGenerator;
