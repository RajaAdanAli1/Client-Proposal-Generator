import React, { useState } from 'react';
import { exportToPDF, exportToDocx } from '../../utils/exportUtils';

const ProposalEditor = ({ proposal, jobInfo, onBack }) => {
  const [content, setContent] = useState(proposal.content);
  const [saving, setSaving] = useState(false);
  const [exporting, setExporting] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const proposalData = {
        ...proposal,
        content,
        jobInfo,
        updatedAt: new Date().toISOString()
      };

      await chrome.runtime.sendMessage({
        action: 'saveProposal',
        proposal: proposalData
      });

      alert('Proposal saved successfully!');
    } catch (error) {
      alert('Failed to save proposal');
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportToPDF(content, jobInfo);
    } catch (error) {
      alert('Failed to export PDF');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleExportDocx = async () => {
    setExporting(true);
    try {
      await exportToDocx(content, jobInfo);
    } catch (error) {
      alert('Failed to export DOCX');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    alert('Proposal copied to clipboard!');
  };

  return (
    <div className="proposal-editor">
      <div className="editor-header">
        <button className="btn-back" onClick={onBack}>
          ← Back
        </button>
        <div className="editor-actions">
          <button className="btn-icon" onClick={handleCopy} title="Copy to clipboard">
            📋 Copy
          </button>
          <button className="btn-icon" onClick={handleSave} disabled={saving}>
            {saving ? '...' : '💾 Save'}
          </button>
        </div>
      </div>

      <div className="editor-info">
        <h3>{jobInfo?.title || 'Untitled Proposal'}</h3>
        <span className="tone-badge">{proposal.tone}</span>
      </div>

      <div className="editor-container">
        <textarea
          className="proposal-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Edit your proposal here..."
        />
      </div>

      <div className="editor-stats">
        <span>{content.split(/\s+/).filter(w => w).length} words</span>
        <span>{content.length} characters</span>
      </div>

      <div className="export-section">
        <h4>Export Options:</h4>
        <div className="export-buttons">
          <button
            className="btn-export"
            onClick={handleExportPDF}
            disabled={exporting}
          >
            <span>📄</span>
            Export as PDF
          </button>
          <button
            className="btn-export"
            onClick={handleExportDocx}
            disabled={exporting}
          >
            <span>📝</span>
            Export as DOCX
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProposalEditor;
