// Application bootstrap
// Entry point for the application

import App from './App.js';
import '../styles/main.css';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});