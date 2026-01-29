// Content script for Freelancer job pages
(function() {
  'use strict';

  // Extract job information from Freelancer
  function extractJobInfo() {
    const jobData = {
      platform: 'Freelancer',
      url: window.location.href,
      timestamp: new Date().toISOString()
    };

    try {
      // Extract title
      const titleElement = document.querySelector('h1.PageProjectViewLogout-header-title, h1[class*="project-title"]');
      if (titleElement) {
        jobData.title = titleElement.textContent.trim();
      }

      // Extract description
      const descriptionSelectors = [
        '.PageProjectViewLogout-description',
        '[class*="project-description"]',
        '.project-detail-description'
      ];
      
      for (const selector of descriptionSelectors) {
        const descElement = document.querySelector(selector);
        if (descElement) {
          jobData.description = descElement.textContent.trim();
          break;
        }
      }

      // Extract budget
      const budgetElement = document.querySelector('.PageProjectViewLogout-header-byLine, [class*="budget"]');
      if (budgetElement) {
        jobData.budget = budgetElement.textContent.trim();
      }

      // Extract skills
      const skillElements = document.querySelectorAll('.PageProjectViewLogout-skills a, [class*="skill"] a, .project-skills a');
      if (skillElements.length > 0) {
        jobData.requirements = Array.from(skillElements)
          .map(el => el.textContent.trim())
          .filter(text => text.length > 0);
      }

      // Extract project details
      const detailsElement = document.querySelector('.PageProjectViewLogout-details, [class*="project-details"]');
      if (detailsElement) {
        const details = detailsElement.textContent;
        
        // Extract bids
        const bidsMatch = details.match(/(\d+)\s*bids?/i);
        if (bidsMatch) {
          jobData.bids = bidsMatch[1];
        }

        // Extract time left
        const timeMatch = details.match(/(\d+\s*(?:hour|day|week)s?\s*left)/i);
        if (timeMatch) {
          jobData.timeLeft = timeMatch[1];
        }
      }

      // Extract project type
      const projectTypeElement = document.querySelector('[class*="project-type"]');
      if (projectTypeElement) {
        jobData.projectType = projectTypeElement.textContent.trim();
      }

      // Extract employer info
      const employerElement = document.querySelector('.employer-info, [class*="employer"]');
      if (employerElement) {
        jobData.employerInfo = employerElement.textContent.trim();
      }

      // Extract pain points
      if (jobData.description) {
        jobData.painPoints = extractPainPoints(jobData.description);
      }

    } catch (error) {
      console.error('Error extracting Freelancer job info:', error);
    }

    return jobData;
  }

  // Extract pain points from description
  function extractPainPoints(description) {
    const painPoints = [];
    const keywords = [
      'need', 'require', 'must have', 'looking for', 'urgent', 
      'problem', 'issue', 'challenge', 'struggling', 'help',
      'improve', 'fix', 'solve', 'deadline', 'asap',
      'experienced', 'skilled', 'qualified'
    ];

    const sentences = description.split(/[.!?]+/);
    sentences.forEach(sentence => {
      const lowerSentence = sentence.toLowerCase();
      if (keywords.some(keyword => lowerSentence.includes(keyword))) {
        const trimmed = sentence.trim();
        if (trimmed.length > 10) {
          painPoints.push(trimmed);
        }
      }
    });

    return painPoints.slice(0, 5);
  }

  // Listen for messages from popup
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'extractJobInfo') {
      const jobInfo = extractJobInfo();
      sendResponse({ success: true, data: jobInfo });
    }
    return true;
  });

  // Auto-extract and cache when page loads
  window.addEventListener('load', () => {
    setTimeout(() => {
      const jobInfo = extractJobInfo();
      chrome.storage.local.set({ 
        currentJobInfo: jobInfo,
        lastExtraction: Date.now()
      });
    }, 2000);
  });

})();
