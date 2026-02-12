// Navigation bar component with active state handling

export default class Navigation {
  constructor() {
    this.currentPath = window.location.pathname;
  }
  
  isActive(path) {
    const current = this.currentPath;
    
    // Exact match for home
    if (path === '/' && current === '/') {
      return true;
    }
    
    // Check if current path starts with the nav path (for nested routes)
    if (path !== '/' && current.startsWith(path)) {
      return true;
    }
    
    return false;
  }
  
  render() {
    return `
      <nav class="navigation">
        <div class="nav-container">
          <div class="nav-brand">
            <a href="/" data-link>
              <span class="brand-icon">🚗</span>
              <span class="brand-text">Vehicle Dashboard</span>
            </a>
          </div>
          <ul class="nav-links">
            <li>
              <a 
                href="/" 
                data-link 
                class="nav-link ${this.isActive('/') ? 'active' : ''}"
              >
                Dashboard
              </a>
            </li>
          </ul>
        </div>
      </nav>
    `;
  }
}