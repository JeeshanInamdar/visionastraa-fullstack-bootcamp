// Dashboard - Vehicle list view

import { vehicles } from '../../data/vehicles.js';

export default class Dashboard {
  constructor(params) {
    this.params = params;
  }
  
  getStatusBadgeClass(status) {
    const statusMap = {
      'Available': 'status-available',
      'Reserved': 'status-reserved',
      'In Service': 'status-service'
    };
    return statusMap[status] || 'status-default';
  }
  
  render() {
    return `
      <div class="page-container">
        <div class="page-header">
          <h1>Vehicle Inventory</h1>
          <p class="subtitle">Manage your fleet of ${vehicles.length} vehicles</p>
        </div>
        
        <div class="vehicle-grid">
          ${vehicles.map(vehicle => `
            <div class="vehicle-card">
              <div class="vehicle-card-header">
                <h2>${vehicle.year} ${vehicle.make} ${vehicle.model}</h2>
                <span class="status-badge ${this.getStatusBadgeClass(vehicle.status)}">
                  ${vehicle.status}
                </span>
              </div>
              
              <div class="vehicle-card-body">
                <div class="vehicle-info">
                  <div class="info-item">
                    <span class="info-label">Color:</span>
                    <span class="info-value">${vehicle.color}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Mileage:</span>
                    <span class="info-value">${vehicle.mileage.toLocaleString()} mi</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Type:</span>
                    <span class="info-value">${vehicle.type}</span>
                  </div>
                  <div class="info-item">
                    <span class="info-label">Price:</span>
                    <span class="info-value price">$${vehicle.price.toLocaleString()}</span>
                  </div>
                </div>
                
                <div class="vehicle-features">
                  ${vehicle.features.slice(0, 2).map(feature => 
                    `<span class="feature-tag">${feature}</span>`
                  ).join('')}
                  ${vehicle.features.length > 2 ? 
                    `<span class="feature-tag">+${vehicle.features.length - 2} more</span>` : 
                    ''
                  }
                </div>
              </div>
              
              <div class="vehicle-card-footer">
                <a href="/vehicle/${vehicle.id}" data-link class="btn btn-primary">
                  View Details
                </a>
                <a href="/vehicle/${vehicle.id}/edit" data-link class="btn btn-secondary">
                  Edit
                </a>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
}