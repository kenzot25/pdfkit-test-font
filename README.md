# PDFKit Font Tester

This is a **modified fork** of [PDFKit](https://github.com/foliojs/pdfkit) specifically created for **font testing and debugging purposes**.

## Overview

This repository contains a customized version of PDFKit with enhanced font debugging capabilities. The original PDFKit library has been extended with tools to help diagnose, inspect, and fix font-related issues, particularly problems with font metrics and table structures.

## Key Modifications

### 1. Font Metrics Editing (`lib/font/utils.js`)
- **`editHheaNumberOfHMetrics()`** - Directly edit the `numberOfHMetrics` field in the `hhea` (Horizontal Header) table
- **`getHheaNumberOfHMetrics()`** - Read the current `numberOfHMetrics` value
- **`fixHheaNumberOfHMetrics()`** - Automatically fix `numberOfHMetrics` based on actual font data

### 2. Enhanced Error Handling
- Improved error messages in `lib/font/embedded.js` and `lib/font_factory.js`
- Better diagnostics for missing or corrupted font tables
- Detailed error reporting for font metrics reading issues

### 3. Font Debugging Interface (`test-font.html`)
A comprehensive browser-based tool for:
- **Uploading fonts** (TTF, OTF, WOFF, WOFF2, TTC, DFONT)
- **Testing font rendering** in PDFs
- **Inspecting font properties** (tables, metrics, metadata)
- **Editing font metrics** directly in the browser
- **Diagnosing font issues** with detailed table analysis

## Features

### Font Debug Inspector
- Visual inspection of font file structure
- Table presence/absence indicators
- Font properties display (PostScript name, family, metrics)
- HHEA and MAXP table details
- Support for TTF, OTF, and WOFF formats

### Font Metrics Editing
- Get current `numberOfHMetrics` value
- Set custom `numberOfHMetrics` value
- Auto-fix `numberOfHMetrics` based on font data
- Direct binary editing of font files

### Font Testing
- Generate PDFs with custom fonts
- Test font metrics and rendering
- Preview PDF output in browser
- Detailed logging of font operations

## Usage

### Browser Interface

1. Open `test-font.html` in a web browser
2. Upload a font file using the file input
3. Use the debug tools to:
   - **Debug Font**: View detailed font information and table structure
   - **Get Value**: Read current `numberOfHMetrics`
   - **Set Value**: Manually set `numberOfHMetrics`
   - **Auto-Fix**: Automatically correct `numberOfHMetrics`
   - **Diagnose**: Check for missing or corrupted font tables

### Programmatic Usage

```javascript
import PDFFontFactory from './lib/font_factory.js';

// Get numberOfHMetrics from a font file
const fontData = fs.readFileSync('font.ttf');
const numberOfHMetrics = PDFFontFactory.getNumberOfHMetrics(fontData);

// Edit numberOfHMetrics
const modifiedFont = PDFFontFactory.editNumberOfHMetrics(fontData, 2048);

// Auto-fix numberOfHMetrics
const fixedFont = PDFFontFactory.fixNumberOfHMetrics(fontData);
```

## Building

```bash
# Install dependencies
yarn install

# Build the library
yarn build

# The standalone browser bundle will be in js/pdfkit.standalone.js
```

## Deployment

This project can be deployed to Vercel as a static site. The `test-font.html` file serves as the main interface.

```bash
# Deploy to Vercel
vercel
```

See `VERCEL_DEPLOY.md` for detailed deployment instructions.

## Original PDFKit

This project is based on [PDFKit](https://github.com/foliojs/pdfkit) by Devon Govett and contributors.

**Original License**: MIT  
**Original Repository**: https://github.com/foliojs/pdfkit

## Modifications Made

1. **Added `lib/font/utils.js`** - Font table editing utilities
2. **Modified `lib/font_factory.js`** - Added static methods for font editing
3. **Enhanced `lib/font/embedded.js`** - Improved error handling and diagnostics
4. **Created `test-font.html`** - Browser-based font testing and debugging interface

## Purpose

This fork was created to:
- Debug font metrics issues in PDFKit
- Test font compatibility and table structures
- Provide tools for fixing corrupted or malformed font files
- Offer a user-friendly interface for font inspection

## Contributing

This is a specialized fork for font testing. For general PDFKit contributions, please refer to the [original PDFKit repository](https://github.com/foliojs/pdfkit).

## License

MIT (same as original PDFKit)
