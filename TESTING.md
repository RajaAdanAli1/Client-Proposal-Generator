# Testing Guide

## Pre-Build Tests

Before building the extension, verify your setup:

### 1. Node.js and NPM
```bash
node --version  # Should be 16+
npm --version   # Should be 8+
```

### 2. Dependencies Installation
```bash
npm install
# Should complete without errors
# Check for any peer dependency warnings
```

## Build Tests

### 1. Development Build
```bash
npm run dev
# Should output: "webpack compiled successfully"
# Watch mode should stay active
```

### 2. Production Build
```bash
npm run build
# Should create dist/ folder with:
# - manifest.json
# - popup.html
# - popup.js
# - background.js
# - content/ folder with scripts
# - icons/ folder
```

### 3. Verify Build Output
```bash
# Check dist folder structure (Windows PowerShell)
Get-ChildItem -Path "dist" -Recurse | Select-Object FullName

# Should see:
# dist/manifest.json
# dist/popup.html
# dist/popup.js
# dist/background.js
# dist/content/fiverr.js
# dist/content/upwork.js
# dist/content/freelancer.js
# dist/icons/icon16.png
# dist/icons/icon32.png
# dist/icons/icon48.png
# dist/icons/icon128.png
```

## Extension Loading Tests

### 1. Load in Chrome
1. Navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `dist/` folder
5. Extension should appear without errors

**Expected Result:** Extension loads successfully with icon visible

**Common Issues:**
- Missing icons → Generate using icon-generator.html
- Manifest errors → Check manifest.json syntax
- Build errors → Re-run `npm run build`

### 2. Verify Permissions
Check that extension has:
- ✅ Storage permission
- ✅ Active tab permission
- ✅ Host permissions for Fiverr, Upwork, Freelancer

## Functional Tests

### Test 1: Extension Popup

**Steps:**
1. Click extension icon in Chrome toolbar
2. Popup should open (600x500px)
3. Should show "No Job Detected" state

**Expected:**
- Clean UI loads
- No console errors
- Refresh button is clickable

### Test 2: Fiverr Job Detection

**Steps:**
1. Go to: https://www.fiverr.com/gigs/any-gig-page
2. Wait 2 seconds for auto-extraction
3. Click extension icon

**Expected:**
- Job title displayed
- Budget shown (if available)
- Skills/requirements listed
- Pain points detected

**Troubleshooting:**
- If no data: Page structure may have changed
- Check DevTools console for errors
- Verify content script loaded: `chrome.storage.local.get(['currentJobInfo'])`

### Test 3: Upwork Job Detection

**Steps:**
1. Go to any Upwork job posting
2. Wait for page load
3. Click extension icon

**Expected:**
- Job information extracted
- Platform badge shows "Upwork"
- Description preview visible

### Test 4: Freelancer Job Detection

**Steps:**
1. Go to any Freelancer project page
2. Wait for extraction
3. Open extension

**Expected:**
- Project title and details shown
- Skills extracted
- Budget information displayed

### Test 5: Proposal Generation

**Steps:**
1. On any job page with detected info
2. Select tone: "Professional"
3. Click "Generate Proposal"
4. Wait for generation

**Expected:**
- Editor view opens
- Proposal content generated
- Tone badge shows "professional"
- Content is relevant to job

**Verify Content Includes:**
- Greeting
- Job title reference
- Skills/requirements mention
- Professional closing

### Test 6: Proposal Editing

**Steps:**
1. After generating a proposal
2. Edit the content in textarea
3. Check word/character count updates

**Expected:**
- Text is fully editable
- Counts update in real-time
- No lag when typing

### Test 7: Copy to Clipboard

**Steps:**
1. In editor view
2. Click "Copy" button
3. Paste in a text editor

**Expected:**
- Full proposal text copied
- Success alert shown
- Formatting preserved

### Test 8: Save Proposal

**Steps:**
1. In editor view
2. Click "Save" button
3. Wait for confirmation

**Expected:**
- Success message appears
- Proposal saved to storage

**Verify Storage:**
```javascript
// In DevTools console:
chrome.storage.local.get(['proposals'], (result) => {
  console.log(result.proposals);
});
```

### Test 9: Export to PDF

**Steps:**
1. Generate and edit a proposal
2. Click "Export as PDF"
3. Check downloads folder

**Expected:**
- PDF file downloads
- Filename: `proposal_[job_title]_[timestamp].pdf`
- PDF opens correctly
- Content is readable and formatted

### Test 10: Export to DOCX

**Steps:**
1. In editor view
2. Click "Export as DOCX"
3. Open downloaded file in Word

**Expected:**
- DOCX file downloads
- Opens in Microsoft Word/Google Docs
- Formatting intact
- All content present

### Test 11: View History

**Steps:**
1. Generate and save 2-3 proposals
2. Click "History" button
3. View saved proposals list

**Expected:**
- All saved proposals listed
- Most recent appears first
- Platform badges visible
- Dates shown correctly

### Test 12: Filter History

**Steps:**
1. In history view
2. Generate proposals with different tones
3. Click tone filter buttons

**Expected:**
- List filters by selected tone
- Count updates correctly
- "All" shows all proposals

### Test 13: Edit from History

**Steps:**
1. In history view
2. Click "Edit" on any proposal
3. Make changes and save

**Expected:**
- Editor opens with proposal content
- Can modify and re-save
- Updates reflected in history

### Test 14: Delete Proposal

**Steps:**
1. In history view
2. Click "Delete" on a proposal
3. Confirm deletion

**Expected:**
- Confirmation dialog appears
- Proposal removed from list
- Storage updated

### Test 15: Tone Presets

**Test each tone:**

**Professional:**
- Formal greeting "Dear Hiring Manager"
- Business language
- Structured format

**Friendly:**
- Casual greeting "Hi there! 👋"
- Conversational tone
- Emoji usage

**Persuasive:**
- Confident language
- Results-focused
- Compelling call-to-action

## Performance Tests

### 1. Extension Size
```bash
# Check extension size (should be < 5MB)
Get-ChildItem -Path "dist" -Recurse | Measure-Object -Property Length -Sum
```

### 2. Load Time
- Popup should open in < 500ms
- Proposal generation in < 2 seconds
- Export should complete in < 3 seconds

### 3. Memory Usage
- Check in Chrome Task Manager (Shift+Esc)
- Extension should use < 50MB RAM
- No memory leaks after repeated use

## Browser Compatibility Tests

### Chrome (Primary)
- Test on latest Chrome version
- Verify all features work

### Edge
- Load extension in Edge
- Test core functionality

### Brave
- Load in Brave browser
- Verify ad-blocking doesn't interfere

## Regression Testing Checklist

Before each release, verify:

- [ ] Extension loads without errors
- [ ] All three platforms extract correctly
- [ ] All tone presets generate properly
- [ ] PDF export works
- [ ] DOCX export works
- [ ] History saves and loads
- [ ] Filters work correctly
- [ ] Delete functionality works
- [ ] Copy to clipboard works
- [ ] UI is responsive
- [ ] No console errors
- [ ] Storage doesn't exceed limits
- [ ] Permissions are minimal
- [ ] Icons display correctly

## Automated Testing (Future)

Consider adding:

```javascript
// Example test with Jest
describe('Proposal Generator', () => {
  test('generates professional proposal', () => {
    const jobInfo = {
      title: 'Web Developer Needed',
      description: 'Need React developer',
      platform: 'Upwork'
    };
    
    const proposal = generateProposal(jobInfo, 'professional');
    
    expect(proposal.content).toContain('Dear Hiring Manager');
    expect(proposal.content).toContain('Web Developer Needed');
    expect(proposal.tone).toBe('professional');
  });
});
```

## User Acceptance Testing

Ask beta testers to verify:

1. **Ease of Use:** Can generate proposal in < 1 minute?
2. **Proposal Quality:** Is generated content useful?
3. **Export Quality:** Are exports professional-looking?
4. **UI/UX:** Is interface intuitive?
5. **Performance:** Does it feel fast?

## Bug Reporting Template

When users report bugs, collect:

```
**Environment:**
- Browser: Chrome/Edge/Brave
- Version: [e.g., 120.0.6099.109]
- OS: Windows/Mac/Linux

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error...

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happens

**Screenshots:**
Attach if applicable

**Console Errors:**
Copy any red errors from DevTools
```

## Production Readiness Checklist

Before publishing to Chrome Web Store:

- [ ] All tests pass
- [ ] No console errors
- [ ] Performance is acceptable
- [ ] Icons are professional
- [ ] Privacy policy added
- [ ] Terms of service created
- [ ] Store listing prepared
- [ ] Screenshots captured
- [ ] Promo video created (optional)
- [ ] Beta tested with 10+ users
- [ ] Code is minified and optimized

---

**Test often, release confidently! 🚀**
