# Chrome Extension with TypeScript, React, and Tailwind CSS

This project is a Chrome extension built using TypeScript, React, and Tailwind CSS. It serves as a boilerplate for creating lightweight and efficient Chrome extensions.

## Project Structure

```
chrome-extension-ts-react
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

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd chrome-extension-ts-react
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Build the project:**

   ```bash
   npm run build
   ```

4. **Load the extension in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`.
   - Enable "Developer mode".
   - Click "Load unpacked" and select the `public` directory of the project.

## Features

- **Background Script:** Handles background tasks and event listeners.
- **Content Script:** Injects React components into web pages.
- **Popup UI:** A user-friendly interface for the extension using React and Tailwind CSS.
- **Utility Functions:** Shared utility functions for various tasks.

## Customization

- Modify the `tailwind.config.js` file to customize Tailwind CSS settings.
- Update the `manifest.json` file in the `public` directory to change extension metadata and permissions.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.