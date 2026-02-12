// Core routing logic
// Handles URL changes and renders appropriate components

import { matchRoute } from '../../config/routes.js';

export default class Router {
  constructor(rootElement) {
    this.rootElement = rootElement;
    this.currentRoute = null;
    this.params = {};
    
    // Listen for navigation events
    this.init();
  }
  
  init() {
    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
      this.handleRouteChange();
    });
    
    // Handle link clicks for navigation
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-link]')) {
        e.preventDefault();
        this.navigateTo(e.target.getAttribute('href'));
      }
    });
    
    // Initial route render
    this.handleRouteChange();
  }
  
  navigateTo(path) {
    // Update browser history
    window.history.pushState(null, null, path);
    this.handleRouteChange();
  }
  
  handleRouteChange() {
    const pathname = window.location.pathname;
    const matched = matchRoute(pathname);
    
    if (matched) {
      this.currentRoute = matched.route;
      this.params = matched.params;
      this.render();
    } else {
      // No route matched - show 404
      this.navigateTo('/404');
    }
  }
  
  render() {
    if (!this.currentRoute) return;
    
    // Create component instance with params
    const ComponentClass = this.currentRoute.component;
    const component = new ComponentClass(this.params);
    
    // Render component
    this.rootElement.innerHTML = component.render();
    
    // Call mounted lifecycle if exists
    if (component.mounted) {
      component.mounted();
    }
  }
  
  getCurrentPath() {
    return window.location.pathname;
  }
}