// Content script for Fiverr job pages
(function() {
  'use strict';

  // Extract job information from Fiverr
  function extractJobInfo() {
    const jobData = {
      platform: 'Fiverr',
      url: window.location.href,
      timestamp: new Date().toISOString()
    };

    try {
      // Extract title
      const titleElement = document.querySelector('[data-id="brief-title"], .brief-title, h1');
      if (titleElement) {
        jobData.title = titleElement.textContent.trim();
      }

      // Extract description
      const descriptionSelectors = [
        '[data-id="brief-description"]',
        '.brief-description',
        '.description-content',
        '.request-description'
      ];
      
      for (const selector of descriptionSelectors) {
        const descElement = document.querySelector(selector);
        if (descElement) {
          jobData.description = descElement.textContent.trim();
          break;
        }
      }

      // Extract budget
      const budgetElement = document.querySelector('[data-id="brief-budget"], .brief-budget, .budget-display');
      if (budgetElement) {
        jobData.budget = budgetElement.textContent.trim();
      }

      // Extract delivery time
      const deliveryElement = document.querySelector('[data-id="brief-delivery"], .delivery-time');
      if (deliveryElement) {
        jobData.deliveryTime = deliveryElement.textContent.trim();
      }

      // Extract requirements/skills
      const requirementElements = document.querySelectorAll('.tag, .skill-tag, [data-id="skill"]');
      if (requirementElements.length > 0) {
        jobData.requirements = Array.from(requirementElements)
          .map(el => el.textContent.trim())
          .filter(text => text.length > 0);
      }

      // Extract category
      const categoryElement = document.querySelector('.category, [data-id="category"]');
      if (categoryElement) {
        jobData.category = categoryElement.textContent.trim();
      }

      // Extract pain points (look for specific keywords in description)
      if (jobData.description) {
        jobData.painPoints = extractPainPoints(jobData.description);
      }

    } catch (error) {
      console.error('Error extracting Fiverr job info:', error);
    }

    return jobData;
  }

  // Extract pain points from description
  function extractPainPoints(description) {
    const painPoints = [];
    const keywords = [
      'need', 'require', 'must have', 'looking for', 'urgent', 
      'problem', 'issue', 'challenge', 'struggling', 'help',
      'improve', 'fix', 'solve', 'deadline', 'asap'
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

    return painPoints.slice(0, 5); // Limit to top 5 pain points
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
