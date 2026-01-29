# Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Development mode (hot reload)
npm run dev

# Production build
npm run build

# Load extension in Chrome
# 1. Open chrome://extensions/
# 2. Enable Developer mode
# 3. Click "Load unpacked"
# 4. Select the dist/ folder
```

## 📁 Project Structure

```
Client Proposal Generator/
├── src/
│   ├── popup/                    # React UI
│   │   ├── components/
│   │   │   ├── ProposalGenerator.js   # Main generator UI
│   │   │   ├── ProposalEditor.js      # Editor with export
│   │   │   └── ProposalHistory.js     # History dashboard
│   │   ├── App.js               # Main app component
│   │   ├── index.js             # React entry point
│   │   ├── popup.html           # Popup HTML
│   │   └── styles.css           # All styles
│   ├── content/                 # Content scripts
│   │   ├── fiverr.js           # Fiverr scraper
│   │   ├── upwork.js           # Upwork scraper
│   │   └── freelancer.js       # Freelancer scraper
│   ├── utils/                   # Utility functions
│   │   ├── proposalGenerator.js # Template engine
│   │   └── exportUtils.js      # PDF/DOCX export
│   └── background.js            # Service worker
├── icons/                       # Extension icons
├── dist/                        # Build output (auto-generated)
├── manifest.json               # Extension manifest
├── package.json                # NPM dependencies
├── webpack.config.js           # Build configuration
├── README.md                   # Main documentation
├── SETUP.md                    # Setup instructions
├── MONETIZATION.md             # Monetization guide
└── icon-generator.html         # Icon generator tool
```

## 🎯 Key Features

### Content Extraction
- Automatic job info detection on Fiverr, Upwork, Freelancer
- Extracts: title, description, budget, requirements, pain points
- Caches extracted data in Chrome storage

### Proposal Generation
- 3 tone presets: Professional, Friendly, Persuasive
- Template-based generation system
- Customizable templates in `src/utils/proposalGenerator.js`

### Editing & Export
- Rich text editor with live character/word count
- Export to PDF (jsPDF)
- Export to DOCX (docx.js)
- Copy to clipboard functionality

### History Management
- Saves all generated proposals
- Filter by tone preset
- Edit and re-export previous proposals
- Stores last 100 proposals

## 🔧 Customization Points

### Add New Tone Preset

Edit `src/utils/proposalGenerator.js`:

```javascript
templates.custom_tone = {
  greeting: (jobInfo) => `Your greeting...`,
  introduction: (jobInfo) => `Your intro...`,
  // ... other sections
};
```

Then update `src/popup/components/ProposalGenerator.js`:

```javascript
const tones = [
  // ... existing tones
  { 
    value: 'custom_tone', 
    label: 'Custom', 
    icon: '🎨',
    description: 'Your custom style'
  }
];
```

### Improve Content Extraction

Edit platform-specific content scripts:
- `src/content/fiverr.js`
- `src/content/upwork.js`
- `src/content/freelancer.js`

Update CSS selectors in `extractJobInfo()` function.

### Customize Styling

Edit `src/popup/styles.css`:
- Color scheme: `:root` CSS variables
- Component styles: Individual class styles
- Layout: Flexbox/Grid properties

### Add AI Integration

1. Get API key from OpenAI/Anthropic
2. Edit `src/utils/proposalGenerator.js`
3. Implement `generateProposalWithAI()` function
4. Add API key storage in settings

## 🐛 Debugging

### Content Script Issues
```javascript
// Open DevTools on the job page
// Check Console for errors
// Verify selectors are correct
console.log('Extracted data:', jobInfo);
```

### Popup Issues
```javascript
// Right-click extension icon → Inspect popup
// Check React DevTools
// Verify state management
```

### Background Worker
```
// Go to chrome://extensions/
// Click "service worker" under your extension
// Check logs and storage
```

### Storage Inspection
```javascript
// In popup console:
chrome.storage.local.get(null, (data) => console.log(data));
```

## 📊 Performance Tips

1. **Content Scripts:**
   - Run at `document_idle` for better performance
   - Cache extracted data to avoid re-scraping
   - Use debouncing for real-time extraction

2. **React UI:**
   - Memoize expensive computations
   - Lazy load heavy components
   - Optimize re-renders with React.memo

3. **Storage:**
   - Limit proposal history to 100 items
   - Compress large text data
   - Use chrome.storage.sync for settings

## 🔐 Security Best Practices

- Never store API keys in code (use chrome.storage.local)
- Sanitize user input before exporting
- Validate extracted data before processing
- Use HTTPS for all external API calls
- Follow Chrome Extension security policies

## 🎨 UI Customization

### Color Scheme
```css
:root {
  --primary-color: #4f46e5;    /* Main brand color */
  --primary-hover: #4338ca;    /* Hover state */
  --secondary-color: #64748b;  /* Secondary actions */
  --success-color: #10b981;    /* Success states */
  --danger-color: #ef4444;     /* Delete/error */
}
```

### Font Family
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', ...;
}
```

## 📱 Browser Compatibility

- **Supported:** Chrome, Edge, Brave, Opera
- **Not Supported:** Firefox (uses different extension API)
- **Minimum Chrome Version:** 88+ (Manifest V3 requirement)

## 🔄 Update Strategy

When platforms change their HTML:

1. Inspect new page structure
2. Update selectors in content scripts
3. Test extraction thoroughly
4. Rebuild and reload extension
5. Push update to Chrome Web Store

## 💡 Feature Ideas

- [ ] LinkedIn job integration
- [ ] Indeed job integration
- [ ] Custom template builder
- [ ] Team collaboration features
- [ ] Proposal analytics dashboard
- [ ] Browser notification for proposal success
- [ ] Email integration
- [ ] Mobile app companion
- [ ] Proposal A/B testing
- [ ] Client response tracking

## 📞 Support Resources

- **Chrome Extension Docs:** https://developer.chrome.com/docs/extensions/
- **React Docs:** https://react.dev/
- **jsPDF Docs:** https://github.com/parallax/jsPDF
- **docx Docs:** https://docx.js.org/

## 🚢 Publishing Checklist

- [ ] Create developer account ($5 fee)
- [ ] Prepare store listing images (1280x800, 640x400, etc.)
- [ ] Write compelling description
- [ ] Add screenshots (1280x800 or 640x400)
- [ ] Create promotional video (optional)
- [ ] Set privacy policy URL
- [ ] Choose appropriate categories
- [ ] Set pricing (free/paid)
- [ ] Upload ZIP of dist/ folder
- [ ] Submit for review (1-3 days)

---

**Built with ❤️ for freelancers worldwide**
