# Client Proposal Generator

A Chrome Extension that auto-generates professional client proposals from Fiverr, Upwork, and Freelancer job pages.

## Features

- 🎯 **Smart Job Detection**: Automatically extracts job descriptions, requirements, and client pain points
- 📝 **AI-Powered Proposals**: Generates tailored proposal drafts with multiple tone presets
- 🎨 **Multiple Tones**: Choose from formal, friendly, or persuasive writing styles
- 📄 **Export Options**: Export proposals to PDF or DOCX format
- 📊 **History Dashboard**: Track and manage all your generated proposals
- ✏️ **Editable Outputs**: Customize generated proposals before sending

## Installation

### Development Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the extension:
   ```bash
   npm run build
   ```
4. Load the extension in Chrome:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

## Usage

1. **Navigate** to a job posting on Fiverr, Upwork, or Freelancer
2. **Click** the extension icon in your toolbar
3. **Select** your preferred tone (formal, friendly, or persuasive)
4. **Generate** a proposal with one click
5. **Edit** the proposal as needed
6. **Export** to PDF or DOCX

## Tech Stack

- Chrome Extension Manifest V3
- React 18
- Content Scripts for web scraping
- jsPDF & docx for export functionality
- Chrome Storage API for history

## Supported Platforms

- ✅ Fiverr
- ✅ Upwork
- ✅ Freelancer

## Development

Run in development mode with hot reload:
```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

## License

MIT License
