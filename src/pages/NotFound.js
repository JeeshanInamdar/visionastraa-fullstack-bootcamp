// 404 Not Found page

export default class NotFound {
  constructor(params) {
    this.params = params;
  }
  
  render() {
    return `
      <div class="page-container">
        <div class="not-found-container">
          <div class="not-found-content">
            <div class="not-found-icon">🚗💨</div>
            <h1 class="not-found-title">404</h1>
            <h2 class="not-found-subtitle">Page Not Found</h2>
            <p class="not-found-message">
              Oops! The page you're looking for has driven away.
              <br>
              It might have been moved, deleted, or never existed.
            </p>
            <div class="not-found-actions">
              <a href="/" data-link class="btn btn-primary">
                ← Back to Dashboard
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}