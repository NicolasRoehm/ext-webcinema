import React from 'react';
import ReactDOM from 'react-dom';
import App from './components/App';
import './index.css';

import { createRoot } from 'react-dom/client';

const rootElement = document.getElementById('root');

if (rootElement) {
    createRoot(rootElement).render(<App />);
} else {
    console.error('Root element not found');
}