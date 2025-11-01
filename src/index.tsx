import React from 'react';
import { createRoot } from 'react-dom/client';
import { Frame } from './screens';
// Global styles for the app
import './styles/globals.css';
// Additional app-level styles
import './styles/App.css';

const rootElement = document.getElementById('app');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(
  <React.StrictMode>
    <Frame />
  </React.StrictMode>
);