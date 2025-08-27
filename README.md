
# WebCinema — Cinematic Website Walkthrough Extension

WebCinema is a browser extension that lets you create immersive, cinematic walkthroughs of any website. Designed for web agencies and content creators, it enables you to record dynamic promotional videos by simulating 3D camera movements, zooms, and scrolls across web pages.

## Project Structure

```
ext-webcinema
├── src
│   ├── background
│   │   └── index.ts
│   ├── content
│   │   └── index.tsx
│   ├── popup
│   │   ├── components
│   │   │   └── App.tsx
│   │   ├── index.html
│   │   └── index.tsx
│   └── utils
│       └── index.ts
├── public
│   ├── manifest.json
│   └── icons
│       ├── icon16.png
│       ├── icon48.png
│       └── icon128.png
├── webpack.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
└── README.md
```


## Features

- Cinematic navigation: smooth scroll, zoom, and 3D camera effects on any website
- Scenario editor: create, order, and preview shots (scroll, zoom, focus, angle, etc.)
- Real-time preview and playback controls
- Hide UI for clean video capture
- (Planned) Integration with video capture tools or export instructions

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd ext-webcinema
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Build the project:**
   ```bash
   npm run build
   ```
4. **Load the extension in your browser:**
   - Open your browser’s extensions page (e.g., `chrome://extensions/` for Chrome).
   - Enable "Developer mode".
   - Click "Load unpacked" and select the `public` directory.

## Usage

1. Open the extension on the website you want to record.
2. Create a scenario by adding shots (scroll, zoom, focus, etc.).
3. Preview the cinematic walkthrough.
4. Start video recording (using an external tool or following provided instructions).

## Customization

- Edit `tailwind.config.js` to customize styles.
- Update `manifest.json` in `public/` to change extension metadata and permissions.

## License

This project is licensed under the MIT License. See the LICENSE file for details.