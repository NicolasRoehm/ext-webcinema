# Functional Specification — WebCinema Browser Extension

## 1. Project Overview

**WebCinema** is a browser extension designed to create immersive cinematic walkthroughs of websites. The goal is to provide web agencies and content creators with a tool to record dynamic promotional videos, showcasing their web projects with 3D camera-like movements across the page.

## 2. Objectives

- Offer a simple tool to "film" a website with zoom, pan, scroll, and 3D effects.
- Enable the creation of guided walkthroughs (shots, points of interest, transitions).
- Generate promotional videos that highlight key elements of a website in a cinematic way.
- Help web agencies showcase their finished work with engaging, non-flat screen recordings.

## 3. Core Features

### 3.1. Cinematic Navigation

- Vertical movement (smooth scrolling from top to bottom or vice versa).
- Zoom in/out on specific sections or elements.
- 3D effects: tilt, pan, and perspective to add depth.
- Definition of "points of interest" (POI) to visit in a specific order.

### 3.2. Scenario Creation

- UI to add, order, and configure shots (zoom, scroll, pause, angle, etc.).
- Real-time preview of the scenario.
- Save/load scenarios for reuse.

### 3.3. Cinematic Controls

- Play/pause/fast-forward/rewind the walkthrough.
- Adjust movement speed and transition timing.
- Option to hide the UI for clean recording.

### 3.4. Video Export

- Integration with video capture tools (external or via browser API if possible).
- Tips for optimal recording (resolution, framerate, etc.).

## 4. Technical Architecture

- **Browser extension** (Chrome/Edge/Firefox) injecting a control script into the page.
- **Popup UI** for scenario and settings management.
- **Content script** to manipulate the DOM and apply camera effects (CSS transform, scroll, WebGL if needed).
- **Background script** for permissions and internal communication.

## 5. Technologies

- React + TypeScript for the extension UI.
- TailwindCSS for styling.
- Webpack for bundling.
- WebExtension API for cross-browser compatibility.
- Use of `window.scrollTo`, `element.scrollIntoView`, and `transform: perspective()` for effects.
- (Optional) Integration with video capture tools (OBS, Chrome Capture API, etc.).

## 6. User Journey

1. User opens the extension on the website to be recorded.
2. User creates a scenario by adding shots (scroll, zoom, focus on elements, etc.).
3. User previews the cinematic walkthrough.
4. User starts video recording (via external tool or instructions).
5. User obtains a dynamic promotional video of the website.

## 7. Considerations

- Ensure compatibility with various websites (avoid CSS/JS conflicts).
- Provide a simple and intuitive UX.
- Allow quick editing of scenarios.
- Guarantee smooth animations (avoid stuttering).

## 8. Roadmap (example)

1. MVP: vertical scroll + section zoom, basic UI.
2. Add 3D effects (tilt, pan, perspective).
3. Advanced scenario management (save, edit).
4. Video export integration.
5. UX/UI optimization.
