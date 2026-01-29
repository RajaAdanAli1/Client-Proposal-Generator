# Contributing to Client Proposal Generator

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/client-proposal-generator.git
   cd client-proposal-generator
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Start Development**
   ```bash
   npm run dev
   ```

## Code Style Guidelines

### JavaScript/React
- Use functional components with hooks
- Prefer `const` over `let`, avoid `var`
- Use async/await instead of promises chains
- Keep functions small and single-purpose
- Add JSDoc comments for complex functions

```javascript
/**
 * Generates a proposal based on job information
 * @param {Object} jobInfo - The extracted job information
 * @param {string} tone - The tone preset to use
 * @returns {Promise<Object>} Generated proposal object
 */
export async function generateProposal(jobInfo, tone) {
  // Implementation
}
```

### CSS
- Use BEM-like naming convention
- Keep specificity low
- Use CSS variables for theming
- Mobile-first responsive design

```css
/* Good */
.proposal-editor { }
.proposal-editor__header { }
.proposal-editor__header--active { }

/* Avoid */
div.editor > .header.active { }
```

### File Organization
- One component per file
- Group related files in folders
- Use index.js for folder exports
- Keep utilities separate from components

## Feature Requests

### Adding a New Platform

1. **Create Content Script**
   ```javascript
   // src/content/newplatform.js
   (function() {
     function extractJobInfo() {
       return {
         platform: 'NewPlatform',
         title: document.querySelector('.job-title').textContent,
         // ... other fields
       };
     }
     
     chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
       if (request.action === 'extractJobInfo') {
         sendResponse({ success: true, data: extractJobInfo() });
       }
     });
   })();
   ```

2. **Update Manifest**
   ```json
   {
     "content_scripts": [
       {
         "matches": ["https://newplatform.com/jobs/*"],
         "js": ["content/newplatform.js"]
       }
     ]
   }
   ```

3. **Update Webpack Config**
   ```javascript
   entry: {
     // ...
     'content/newplatform': './src/content/newplatform.js'
   }
   ```

4. **Test Thoroughly**
   - Visit job pages on the new platform
   - Verify extraction works
   - Test edge cases (missing data, different layouts)

### Adding a New Tone Preset

1. **Update Template**
   ```javascript
   // src/utils/proposalGenerator.js
   templates.custom = {
     greeting: (jobInfo) => `Custom greeting`,
     introduction: (jobInfo) => `Custom introduction`,
     understanding: (jobInfo) => `Custom understanding`,
     qualifications: (jobInfo) => `Custom qualifications`,
     approach: (jobInfo) => `Custom approach`,
     closing: (jobInfo) => `Custom closing`
   };
   ```

2. **Update UI**
   ```javascript
   // src/popup/components/ProposalGenerator.js
   const tones = [
     // ... existing tones
     {
       value: 'custom',
       label: 'Custom',
       icon: '🎨',
       description: 'Your custom tone'
     }
   ];
   ```

### Adding Export Formats

1. **Create Export Function**
   ```javascript
   // src/utils/exportUtils.js
   export const exportToHTML = async (content, jobInfo) => {
     const html = `
       <!DOCTYPE html>
       <html>
         <head><title>Proposal</title></head>
         <body>${content}</body>
       </html>
     `;
     
     const blob = new Blob([html], { type: 'text/html' });
     const url = URL.createObjectURL(blob);
     const a = document.createElement('a');
     a.href = url;
     a.download = 'proposal.html';
     a.click();
   };
   ```

2. **Add UI Button**
   ```javascript
   // src/popup/components/ProposalEditor.js
   <button onClick={handleExportHTML}>
     Export as HTML
   </button>
   ```

## Pull Request Process

1. **Before Submitting**
   - [ ] Code follows style guidelines
   - [ ] All tests pass
   - [ ] No console errors
   - [ ] README updated if needed
   - [ ] Screenshots for UI changes

2. **PR Template**
   ```markdown
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update
   
   ## Testing
   How to test these changes
   
   ## Screenshots (if applicable)
   Add screenshots here
   ```

3. **Review Process**
   - Code will be reviewed by maintainers
   - Address any feedback
   - Once approved, it will be merged

## Bug Reports

Use this template:

```markdown
**Bug Description**
Clear description of the bug

**To Reproduce**
1. Go to '...'
2. Click on '...'
3. See error

**Expected Behavior**
What should happen

**Screenshots**
If applicable

**Environment**
- Browser: [e.g., Chrome 120]
- Extension Version: [e.g., 1.0.0]
- OS: [e.g., Windows 11]

**Additional Context**
Any other relevant information
```

## Feature Suggestions

Use this template:

```markdown
**Feature Description**
Clear description of the feature

**Problem it Solves**
What problem does this address?

**Proposed Solution**
How would you implement it?

**Alternatives Considered**
Other approaches you've thought about

**Additional Context**
Mockups, examples, etc.
```

## Code Review Checklist

When reviewing PRs, check:

- [ ] Code is readable and well-documented
- [ ] No unnecessary complexity
- [ ] Error handling is appropriate
- [ ] Performance impact is minimal
- [ ] Security considerations addressed
- [ ] Accessibility maintained
- [ ] Browser compatibility preserved

## Release Process

1. **Version Bump**
   ```bash
   npm version patch  # 1.0.0 -> 1.0.1
   npm version minor  # 1.0.0 -> 1.1.0
   npm version major  # 1.0.0 -> 2.0.0
   ```

2. **Build for Production**
   ```bash
   npm run build
   ```

3. **Test Build**
   - Load in Chrome
   - Run full test suite
   - Verify all features work

4. **Create Release**
   - Tag in Git
   - Create release notes
   - Upload to Chrome Web Store

5. **Changelog Format**
   ```markdown
   ## [1.1.0] - 2026-01-30
   
   ### Added
   - New tone preset: Casual
   - LinkedIn job support
   
   ### Fixed
   - Upwork extraction on new UI
   - PDF export formatting
   
   ### Changed
   - Improved proposal quality
   - Updated UI styling
   ```

## Architecture Decisions

### Why Manifest V3?
- Modern API
- Better performance
- Chrome's recommendation
- Future-proof

### Why React?
- Component reusability
- Rich ecosystem
- Easy state management
- Good documentation

### Why Template-Based Generation?
- Fast and reliable
- No external API dependency
- Works offline
- Cost-effective

### Why jsPDF/docx?
- No server required
- Client-side generation
- Free and open-source
- Good documentation

## Performance Guidelines

- Keep bundle size < 5MB
- Lazy load heavy components
- Debounce expensive operations
- Cache extracted data
- Minimize re-renders
- Use Chrome storage efficiently

## Security Guidelines

- Never store API keys in code
- Sanitize all user inputs
- Validate external data
- Use HTTPS for API calls
- Follow least privilege principle
- Regular dependency updates

## Accessibility Guidelines

- Keyboard navigation support
- ARIA labels where needed
- High contrast support
- Screen reader compatibility
- Focus indicators visible
- Semantic HTML

## Future Roadmap

### Short-term (1-3 months)
- [ ] AI integration for enhanced proposals
- [ ] Custom template builder
- [ ] More platform support (LinkedIn, Indeed)
- [ ] Proposal analytics

### Medium-term (3-6 months)
- [ ] Team collaboration features
- [ ] Browser sync across devices
- [ ] Mobile app companion
- [ ] Email integration

### Long-term (6-12 months)
- [ ] Multi-language support
- [ ] Proposal A/B testing
- [ ] Client response tracking
- [ ] Chrome Web Store featured listing

## Getting Help

- **Documentation:** Read all .md files in project root
- **Issues:** Check existing GitHub issues
- **Questions:** Open a discussion on GitHub
- **Chat:** Join our Discord/Slack (if available)

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Mentioned in release notes
- Credited in extension description
- Added to GitHub repository contributors

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow
- Report unacceptable behavior

---

**Thank you for contributing! Together we make freelancing easier for everyone. 🚀**
