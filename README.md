
# Chrome Extension Manager

A Chrome extension diagnostic tool built with Manifest V3, HTML, CSS, and JavaScript.

## Features

- Inspect a specific Chrome extension.
- Display its name and extension ID.
- Check whether it is enabled or disabled.
- Check whether Chrome reports that it may be enabled or disabled.
- Display inspection errors.

## Test Extension

The current test extension ID is:

`haldlgldplgnggkjaafhelgiaglafanh`

## Project Structure

```text
Chrome-Extension-Manager/
├── manifest.json
├── background.js
├── popup.html
├── popup.css
├── popup.js
└── README.md
```

## Installation

1. Download this repository as a ZIP file.
2. Extract the ZIP file.
3. Open Chrome and visit `chrome://extensions`.
4. Turn on Developer mode.
5. Select **Load unpacked**.
6. Choose the extracted project folder.

## Testing

1. Open the Chrome Extension Manager popup.
2. Click **Inspect Extension**.
3. Review the extension's status and permissions.

## Important Notes

This project uses Chrome's Management API.

Chrome and administrator policies control whether extensions can be enabled or disabled. This tool reports the permissions Chrome provides; it does not bypass administrator restrictions.

## Technologies

- HTML
- CSS
- JavaScript
- Chrome Extensions Manifest V3
- Chrome Management API
