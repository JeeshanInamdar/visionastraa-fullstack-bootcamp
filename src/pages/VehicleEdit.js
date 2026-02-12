// Vehicle Edit - Edit form for vehicles

import { getVehicleById, updateVehicle } from '../../data/vehicles.js';

export default class VehicleEdit {
  constructor(params) {
    this.params = params;
    this.vehicle = getVehicleById(params.id);
  }
  
  render() {
    // Handle invalid vehicle ID
    if (!this.vehicle) {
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
          <a href="/vehicle/${this.vehicle.id}" data-link>${this.vehicle.make} ${this.vehicle.model}</a>
          <span class="separator">›</span>
          <span class="current">Edit</span>
        </div>
        
        <div class="edit-container">
          <div class="edit-header">
            <h1>Edit Vehicle</h1>
            <p class="edit-subtitle">Update details for ${this.vehicle.make} ${this.vehicle.model}</p>
          </div>
          
          <form id="editForm" class="edit-form">
            <div class="form-section">
              <h2>Basic Information</h2>
              <div class="form-grid">
                <div class="form-group">
                  <label for="make">Make</label>
                  <input 
                    type="text" 
                    id="make" 
                    name="make" 
                    value="${this.vehicle.make}"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="model">Model</label>
                  <input 
                    type="text" 
                    id="model" 
                    name="model" 
                    value="${this.vehicle.model}"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="year">Year</label>
                  <input 
                    type="number" 
                    id="year" 
                    name="year" 
                    value="${this.vehicle.year}"
                    min="1900"
                    max="2030"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="color">Color</label>
                  <input 
                    type="text" 
                    id="color" 
                    name="color" 
                    value="${this.vehicle.color}"
                    required
                  >
                </div>
              </div>
            </div>
            
            <div class="form-section">
              <h2>Performance & Status</h2>
              <div class="form-grid">
                <div class="form-group">
                  <label for="mileage">Mileage</label>
                  <input 
                    type="number" 
                    id="mileage" 
                    name="mileage" 
                    value="${this.vehicle.mileage}"
                    min="0"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="price">Price ($)</label>
                  <input 
                    type="number" 
                    id="price" 
                    name="price" 
                    value="${this.vehicle.price}"
                    min="0"
                    required
                  >
                </div>
                
                <div class="form-group">
                  <label for="type">Type</label>
                  <select id="type" name="type" required>
                    <option value="Electric" ${this.vehicle.type === 'Electric' ? 'selected' : ''}>Electric</option>
                    <option value="Hybrid" ${this.vehicle.type === 'Hybrid' ? 'selected' : ''}>Hybrid</option>
                    <option value="Sedan" ${this.vehicle.type === 'Sedan' ? 'selected' : ''}>Sedan</option>
                    <option value="SUV" ${this.vehicle.type === 'SUV' ? 'selected' : ''}>SUV</option>
                    <option value="Truck" ${this.vehicle.type === 'Truck' ? 'selected' : ''}>Truck</option>
                  </select>
                </div>
                
                <div class="form-group">
                  <label for="status">Status</label>
                  <select id="status" name="status" required>
                    <option value="Available" ${this.vehicle.status === 'Available' ? 'selected' : ''}>Available</option>
                    <option value="Reserved" ${this.vehicle.status === 'Reserved' ? 'selected' : ''}>Reserved</option>
                    <option value="In Service" ${this.vehicle.status === 'In Service' ? 'selected' : ''}>In Service</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div class="form-actions">
              <a href="/vehicle/${this.vehicle.id}" data-link class="btn btn-secondary">
                Cancel
              </a>
              <button type="submit" class="btn btn-primary">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }
  
  mounted() {
    const form = document.getElementById('editForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSubmit(e);
      });
    }
  }
  
  handleSubmit(e) {
    const formData = new FormData(e.target);
    const updatedData = {
      make: formData.get('make'),
      model: formData.get('model'),
      year: parseInt(formData.get('year')),
      color: formData.get('color'),
      mileage: parseInt(formData.get('mileage')),
      price: parseInt(formData.get('price')),
      type: formData.get('type'),
      status: formData.get('status')
    };
    
    updateVehicle(this.params.id, updatedData);
    
    // Navigate back to detail page
    window.history.pushState(null, null, `/vehicle/${this.params.id}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
}