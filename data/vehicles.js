// Vehicle data store
export const vehicles = [
  {
    id: 1,
    make: "Tesla",
    model: "Model S",
    year: 2023,
    color: "Midnight Silver",
    mileage: 5420,
    status: "Available",
    price: 94990,
    type: "Electric",
    features: ["Autopilot", "Premium Sound", "Glass Roof"]
  },
  {
    id: 2,
    make: "BMW",
    model: "M5",
    year: 2024,
    color: "Sapphire Black",
    mileage: 1200,
    status: "Available",
    price: 106800,
    type: "Hybrid",
    features: ["M Sport Package", "Harman Kardon Sound", "Head-Up Display"]
  },
  {
    id: 3,
    make: "Mercedes-Benz",
    model: "S-Class",
    year: 2023,
    color: "Polar White",
    mileage: 8900,
    status: "In Service",
    price: 114500,
    type: "Sedan",
    features: ["Executive Rear Seat", "Burmester Sound", "Night Vision"]
  },
  {
    id: 4,
    make: "Audi",
    model: "e-tron GT",
    year: 2024,
    color: "Daytona Gray",
    mileage: 2300,
    status: "Available",
    price: 102700,
    type: "Electric",
    features: ["Virtual Cockpit", "Matrix LED", "Sport Exhaust"]
  },
  {
    id: 5,
    make: "Porsche",
    model: "Taycan",
    year: 2023,
    color: "Carmine Red",
    mileage: 4100,
    status: "Reserved",
    price: 86700,
    type: "Electric",
    features: ["Sport Chrono", "PASM", "Porsche Communication"]
  }
];

// Helper function to get vehicle by ID
export function getVehicleById(id) {
  return vehicles.find(vehicle => vehicle.id === parseInt(id));
}

// Helper function to update vehicle
export function updateVehicle(id, updatedData) {
  const index = vehicles.findIndex(vehicle => vehicle.id === parseInt(id));
  if (index !== -1) {
    vehicles[index] = { ...vehicles[index], ...updatedData };
    return vehicles[index];
  }
  return null;
}