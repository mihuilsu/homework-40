import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

/**
 * Application Entry Point
 * 
 * This file is the entry point for the React application.
 * It renders the App component into the root DOM element.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);