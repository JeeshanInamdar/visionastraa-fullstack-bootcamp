// Main application component

import Navigation from './components/Navigation.js';
import Router from './router/Router.js';

export default class App {
  constructor() {
    this.router = null;
  }
  
  init() {
    const appElement = document.getElementById('app');
    
    if (!appElement) {
      console.error('App element not found');
      return;
    }
    
    // Render navigation
    const nav = new Navigation();
    const navContainer = document.createElement('div');
    navContainer.innerHTML = nav.render();
    
    // Create router container
    const routerContainer = document.createElement('div');
    routerContainer.id = 'router-view';
    
    // Clear and setup app structure
    appElement.innerHTML = '';
    appElement.appendChild(navContainer);
    appElement.appendChild(routerContainer);
    
    // Initialize router
    this.router = new Router(routerContainer);
    
    // Update navigation on route change
    window.addEventListener('popstate', () => {
      const newNav = new Navigation();
      navContainer.innerHTML = newNav.render();
    });
  }
}