# Universal Dark Theme Extension

A Chrome extension that instantly converts any website to a perfect dark theme while preserving image colors and making icons properly visible.

## Features

- **One-click dark theme** - Toggle any website to dark mode instantly
- **Persistent across reloads** - Dark theme stays enabled until you turn it off
- **Smart image handling** - Photos and videos keep their original colors
- **Icon optimization** - SVG icons become white for perfect visibility
- **Universal compatibility** - Works on virtually any website

## Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension folder
5. The extension icon will appear in your toolbar

## Usage

1. Navigate to any website
2. Click the extension icon in your toolbar
3. Click "Enable Dark Theme" to activate
4. The theme persists across page reloads and new tabs
5. Click "Disable Dark Theme" to return to original colors

## Technical Details

- Uses CSS `filter: invert(1) hue-rotate(180deg)` for perfect color inversion
- Double-inverts images/videos to maintain original appearance
- Applies `brightness(10)` to SVG icons for optimal visibility
- Stores preferences locally using Chrome storage API
- Includes mutation observer for dynamically loaded content

## Browser Support

- Chrome (Manifest V3)
- Edge (Chromium-based)
- Other Chromium-based browsers

## Privacy

This extension:
- Does not collect any user data
- Does not send information to external servers
- Only stores your theme preference locally
- Requires minimal permissions for functionality