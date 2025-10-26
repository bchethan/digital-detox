# Digital Detox

A Chrome extension designed to help users pause and reflect before accessing distracting websites, promoting digital well-being through mindful browsing habits.

## Overview

Digital Detox (v3.1) intercepts visits to user-defined distracting websites by displaying a full-screen overlay with a 10-second countdown timer. Users must choose between leaving the site or continuing, with a points system that deducts 10 points for each continuation (starting from 100 points). This encourages mindful decision-making and reduces impulsive browsing.

The extension supports custom blocklists with wildcard patterns (e.g., `*://*.youtube.com/*`) and provides an intuitive interface for managing blocked sites.

## Features

- **Custom Blocklist**: Add websites to block using wildcard patterns for flexible matching.
- **Pause and Reflect**: 10-second countdown timer before allowing access to blocked sites.
- **Gamification**: Points system (starts at 100) that decreases by 10 for each time you choose to continue to a blocked site.
- **Quick Block**: Block the current site directly from the extension popup.
- **Settings Page**: Manage your blocklist by adding or removing sites.
- **Overlay UI**: Full-screen, blurred background overlay with a clean, centered detox interface.
- **Media Interruption**: Automatically pauses videos and audio on blocked pages.
- **Persistent Storage**: Blocklist and points are saved locally in Chrome storage.

## Installation

1. Download or clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable "Developer mode" in the top right corner.
4. Click "Load unpacked" and select the `digital-detox` folder.
5. The extension should now be installed and visible in your extensions list.

## Usage

### Blocking Sites
- Click the Digital Detox icon in the Chrome toolbar to open the popup.
- Click "⚙️ Settings" to open the options page and manually add sites to the blocklist using patterns like `*://*.youtube.com/*`.
- Alternatively, from any website, click "➕ Block Current Site" in the popup to quickly add the current domain to the blocklist.

### Managing Blocklist
- Open the options page via the popup or by right-clicking the extension icon and selecting "Options".
- Enter a website pattern in the input field and click "Add".
- View and remove blocked sites from the list below.

### Detox Experience
- When visiting a blocked site, a full-screen overlay appears with a 10-second countdown.
- After the timer, choose "Leave" to close the tab or "Continue?" to proceed (deducting 10 points).
- Your current points are displayed at the bottom of the screen.

### Points System
- Points start at 100 and decrease by 10 each time you continue to a blocked site.
- Points cannot go below 0.
- Points are persisted across browser sessions.

## File Structure

```
digital-detox/
├── manifest.json          # Extension manifest (v3)
├── background.js          # Service worker for tab monitoring and content injection
├── content.js             # Injected script to create overlay and handle media interruption
├── popup.html             # Extension popup HTML
├── popup.js               # Popup functionality (open settings, block current site)
├── options.html           # Settings page HTML
├── options.js             # Settings page functionality (manage blocklist)
├── detox.html             # Detox overlay page HTML
├── detox.js               # Detox overlay logic (timer, buttons, points)
├── style.css              # Styling for detox overlay
└── README.md              # This file
```

## Permissions

The extension requires the following permissions (defined in `manifest.json`):

- `storage`: To save and retrieve the blocklist and points data locally.
- `tabs`: To monitor tab updates and access tab URLs for blocking logic.
- `scripting`: To inject the content script into blocked pages.
- `host_permissions: <all_urls>`: To access and block any website URL.

## Notes

- **Wildcard Patterns**: Use `*` for wildcards in patterns (e.g., `*://*.google.com/*` to block all Google subdomains).
- **Early Injection**: The background script injects the content script as soon as a tab starts loading a blocked URL to ensure the overlay appears immediately.
- **Media Handling**: The content script stops all videos, audio, and page loading to prevent distractions during the pause.
- **Security**: The overlay uses a high z-index and prevents interaction with the underlying page.
- **Compatibility**: Built for Manifest V3, compatible with modern Chrome versions.

## Contributing

Feel free to submit issues or pull requests for improvements. Suggestions for new features, bug fixes, or UI enhancements are welcome.

---

**Promote mindful browsing with Digital Detox! 🌿**
