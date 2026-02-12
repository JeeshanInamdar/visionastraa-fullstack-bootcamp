// Vehicle Detail - Individual vehicle view

import { getVehicleById } from '../../data/vehicles.js';

export default class VehicleDetail {
  constructor(params) {
    this.params = params;
    this.vehicle = getVehicleById(params.id);
  }
  
  render() {
    // Handle invalid vehicle ID
    if (!this.vehicle) {
      // Redirect to 404
      setTimeout(() => {
        window.history.pushState(null, null, '/404');
        window.dispatchEvent(new PopStateEvent('popstate'));
      }, 0);
      return '<div class="loading">Vehicle not found...</div>';
    }
    
    return `
      <div class="page-container">
        <div class="breadcrumb">
          <a href="/" data-link>Dashboard</a>
          <span class="separator">›</span>
          <span class="current">${this.vehicle.make} ${this.vehicle.model}</span>
        </div>
        
        <div class="detail-container">
          <div class="detail-header">
            <div>
              <h1>${this.vehicle.year} ${this.vehicle.make} ${this.vehicle.model}</h1>
              <p class="detail-subtitle">Vehicle ID: #${this.vehicle.id}</p>
            </div>
            <a href="/vehicle/${this.vehicle.id}/edit" data-link class="btn btn-primary">
              Edit Vehicle
            </a>
          </div>
          
          <div class="detail-grid">
            <div class="detail-card">
              <h2>Basic Information</h2>
              <div class="detail-info">
                <div class="detail-row">
                  <span class="detail-label">Make:</span>
                  <span class="detail-value">${this.vehicle.make}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Model:</span>
                  <span class="detail-value">${this.vehicle.model}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Year:</span>
                  <span class="detail-value">${this.vehicle.year}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Color:</span>
                  <span class="detail-value">${this.vehicle.color}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Type:</span>
                  <span class="detail-value">${this.vehicle.type}</span>
                </div>
              </div>
            </div>
            
            <div class="detail-card">
              <h2>Status & Performance</h2>
              <div class="detail-info">
                <div class="detail-row">
                  <span class="detail-label">Status:</span>
                  <span class="detail-value">
                    <span class="status-badge ${this.getStatusClass(this.vehicle.status)}">
                      ${this.vehicle.status}
                    </span>
                  </span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Mileage:</span>
                  <span class="detail-value">${this.vehicle.mileage.toLocaleString()} miles</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">Price:</span>
                  <span class="detail-value price-large">$${this.vehicle.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div class="detail-card full-width">
              <h2>Features & Equipment</h2>
              <div class="features-grid">
                ${this.vehicle.features.map(feature => `
                  <div class="feature-item">
                    <span class="feature-icon">✓</span>
                    <span>${feature}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          
          <div class="detail-actions">
            <a href="/" data-link class="btn btn-secondary">
              ← Back to Dashboard
            </a>
            <a href="/vehicle/${this.vehicle.id}/edit" data-link class="btn btn-primary">
              Edit Vehicle
            </a>
          </div>
        </div>
      </div>
    `;
  }
  
  getStatusClass(status) {
    const statusMap = {
      'Available': 'status-available',
      'Reserved': 'status-reserved',
      'In Service': 'status-service'
    };
    return statusMap[status] || 'status-default';
  }
}