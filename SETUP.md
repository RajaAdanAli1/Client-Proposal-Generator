# Setup and Installation Guide

## Prerequisites

- Node.js 16+ and npm installed
- Google Chrome browser
- Text editor (VS Code recommended)

## Installation Steps

### 1. Install Dependencies

Open a terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including React, webpack, jsPDF, and docx.

### 2. Create Icon Files

Before building, you need to create icon files. Navigate to the `icons/` folder and add:
- icon16.png (16x16 pixels)
- icon32.png (32x32 pixels)  
- icon48.png (48x48 pixels)
- icon128.png (128x128 pixels)

See `icons/README.md` for icon creation guidance.

**Quick placeholder option:** Create simple PNG files with any basic image editor or download free icons from Flaticon/Icons8.

### 3. Build the Extension

Run the build command:

```bash
npm run build
```

This compiles all React components, content scripts, and assets into the `dist/` folder.

For development with hot reload:

```bash
npm run dev
```

### 4. Load Extension in Chrome

1. Open Chrome and navigate to: `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right corner)
3. Click **"Load unpacked"**
4. Select the `dist/` folder from your project directory
5. The extension should now appear in your extensions list

### 5. Pin the Extension

Click the puzzle piece icon in Chrome's toolbar and pin the "Client Proposal Generator" for easy access.

## Testing the Extension

1. **Visit a supported platform:**
   - Go to a job posting on Fiverr.com
   - Or browse projects on Upwork.com
   - Or view opportunities on Freelancer.com

2. **Click the extension icon** in your Chrome toolbar

3. **The extension should detect the job information** and display it

4. **Select a tone** (Professional, Friendly, or Persuasive)

5. **Click "Generate Proposal"** to create your customized proposal

6. **Edit and export** your proposal as PDF or DOCX

## Development Tips

### File Structure
```
src/
├── popup/              # React UI components
│   ├── components/     # UI components
│   ├── App.js         # Main app component
│   ├── index.js       # Entry point
│   └── styles.css     # Styles
├── content/           # Content scripts for scraping
│   ├── fiverr.js
│   ├── upwork.js
│   └── freelancer.js
├── utils/             # Utility functions
│   ├── proposalGenerator.js
│   └── exportUtils.js
└── background.js      # Service worker
```

### Making Changes

1. Edit source files in `src/`
2. Run `npm run build` or keep `npm run dev` running
3. Go to `chrome://extensions/`
4. Click the refresh icon on your extension
5. Test your changes

### Debugging

- **Content Scripts:** Open DevTools on the job page (F12) and check the Console tab
- **Popup:** Right-click the extension icon → "Inspect popup"
- **Background Worker:** Go to `chrome://extensions/` → Click "service worker" under your extension

## Troubleshooting

### Extension won't load
- Ensure all icon files exist in `icons/` folder
- Check that `npm run build` completed without errors
- Verify `dist/` folder contains manifest.json

### Job info not detected
- Ensure you're on a supported platform (Fiverr/Upwork/Freelancer)
- Check that you're viewing an actual job posting page
- Try refreshing the page
- Open DevTools console to see any error messages

### Proposal generation fails
- Check browser console for errors
- Ensure job title and description were extracted
- Try a different tone preset

### Export not working
- Check that jsPDF and docx packages are installed
- Verify browser allows downloads from extensions
- Check browser's download settings

## Building for Production

To create a production-ready build:

```bash
npm run build
```

Then compress the `dist/` folder into a ZIP file for Chrome Web Store submission.

## Adding AI Integration (Optional)

To integrate AI for enhanced proposal generation:

1. Get an API key from OpenAI or Anthropic
2. Update `src/utils/proposalGenerator.js`
3. Add API configuration in extension settings
4. Implement the `generateProposalWithAI` function

## Next Steps

- Customize proposal templates in `src/utils/proposalGenerator.js`
- Add more tone presets
- Enhance content script selectors for better extraction
- Add user preferences and settings
- Implement Chrome Storage sync for cross-device proposals

## Support

For issues or questions:
- Check the console for error messages
- Review the README.md file
- Inspect network requests in DevTools
- Verify Chrome extension permissions

---

**Note:** This extension is for personal use. Ensure compliance with each platform's terms of service when using automated tools.
