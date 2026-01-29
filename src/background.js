// Background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('Client Proposal Generator installed');
  
  // Initialize storage
  chrome.storage.local.set({
    proposals: [],
    settings: {
      defaultTone: 'professional',
      autoSave: true
    }
  });
});

// Listen for messages from content scripts and popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveProposal') {
    saveProposal(request.proposal).then(sendResponse);
    return true;
  }
  
  if (request.action === 'getProposals') {
    getProposals().then(sendResponse);
    return true;
  }
  
  if (request.action === 'deleteProposal') {
    deleteProposal(request.proposalId).then(sendResponse);
    return true;
  }
});

// Save proposal to storage
async function saveProposal(proposal) {
  try {
    const result = await chrome.storage.local.get(['proposals']);
    const proposals = result.proposals || [];
    
    proposal.id = Date.now().toString();
    proposal.savedAt = new Date().toISOString();
    
    proposals.unshift(proposal);
    
    // Keep only last 100 proposals
    if (proposals.length > 100) {
      proposals.length = 100;
    }
    
    await chrome.storage.local.set({ proposals });
    
    return { success: true, proposal };
  } catch (error) {
    console.error('Error saving proposal:', error);
    return { success: false, error: error.message };
  }
}

// Get all proposals
async function getProposals() {
  try {
    const result = await chrome.storage.local.get(['proposals']);
    return { success: true, proposals: result.proposals || [] };
  } catch (error) {
    console.error('Error getting proposals:', error);
    return { success: false, error: error.message };
  }
}

// Delete a proposal
async function deleteProposal(proposalId) {
  try {
    const result = await chrome.storage.local.get(['proposals']);
    const proposals = result.proposals || [];
    
    const filtered = proposals.filter(p => p.id !== proposalId);
    
    await chrome.storage.local.set({ proposals: filtered });
    
    return { success: true };
  } catch (error) {
    console.error('Error deleting proposal:', error);
    return { success: false, error: error.message };
  }
}
