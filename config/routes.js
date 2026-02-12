// Centralized route configuration
// This file defines all routes in one place for easy maintenance and scalability

import Dashboard from '../src/pages/Dashboard.js';
import VehicleDetail from '../src/pages/VehicleDetail.js';
import VehicleEdit from '../src/pages/VehicleEdit.js';
import NotFound from '../src/pages/NotFound.js';

export const routes = [
  {
    path: '/',
    component: Dashboard,
    exact: true,
    name: 'Dashboard'
  },
  {
    path: '/vehicle/:id',
    component: VehicleDetail,
    exact: true,
    name: 'Vehicle Detail'
  },
  {
    path: '/vehicle/:id/edit',
    component: VehicleEdit,
    exact: true,
    name: 'Edit Vehicle'
  },
  {
    path: '/404',
    component: NotFound,
    exact: true,
    name: 'Not Found'
  }
];

// Helper function to match route patterns
export function matchRoute(pathname) {
  for (const route of routes) {
    const pattern = route.path.replace(/:[^\s/]+/g, '([^/]+)');
    const regex = new RegExp(`^${pattern}$`);
    const match = pathname.match(regex);
    
    if (match) {
      const paramNames = (route.path.match(/:[^\s/]+/g) || []).map(p => p.slice(1));
      const params = {};
      
      paramNames.forEach((name, index) => {
        params[name] = match[index + 1];
      });
      
      return { route, params };
    }
  }
  
  return null;
}