// Content script for Upwork job pages
(function() {
  'use strict';

  // Extract job information from Upwork
  function extractJobInfo() {
    const jobData = {
      platform: 'Upwork',
      url: window.location.href,
      timestamp: new Date().toISOString()
    };

    try {
      // Extract title
      const titleElement = document.querySelector('h4[class*="job-title"], h2[class*="job-title"], [data-test="job-title"]');
      if (titleElement) {
        jobData.title = titleElement.textContent.trim();
      }

      // Extract description
      const descriptionSelectors = [
        '[data-test="Description"]',
        '.job-description',
        '[class*="description-text"]',
        'div[class*="job-description"]'
      ];
      
      for (const selector of descriptionSelectors) {
        const descElement = document.querySelector(selector);
        if (descElement) {
          jobData.description = descElement.textContent.trim();
          break;
        }
      }

      // Extract budget/rate
      const budgetElement = document.querySelector('[data-test="budget"], [class*="job-budget"], [class*="price"]');
      if (budgetElement) {
        jobData.budget = budgetElement.textContent.trim();
      }

      // Extract job type (hourly/fixed)
      const jobTypeElement = document.querySelector('[data-test="job-type"], [class*="job-type"]');
      if (jobTypeElement) {
        jobData.jobType = jobTypeElement.textContent.trim();
      }

      // Extract skills
      const skillElements = document.querySelectorAll('[data-test="token"], [class*="skill"], [data-test="skills"] span');
      if (skillElements.length > 0) {
        jobData.requirements = Array.from(skillElements)
          .map(el => el.textContent.trim())
          .filter(text => text.length > 0 && text.length < 50);
      }

      // Extract experience level
      const experienceElement = document.querySelector('[data-test="experience-level"], [class*="experience"]');
      if (experienceElement) {
        jobData.experienceLevel = experienceElement.textContent.trim();
      }

      // Extract project duration
      const durationElement = document.querySelector('[data-test="duration"], [class*="duration"]');
      if (durationElement) {
        jobData.duration = durationElement.textContent.trim();
      }

      // Extract client info
      const clientInfoElement = document.querySelector('[class*="client-info"], [data-test="client-info"]');
      if (clientInfoElement) {
        jobData.clientInfo = clientInfoElement.textContent.trim();
      }

      // Extract pain points
      if (jobData.description) {
        jobData.painPoints = extractPainPoints(jobData.description);
      }

    } catch (error) {
      console.error('Error extracting Upwork job info:', error);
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
      'experienced', 'expert', 'professional'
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
