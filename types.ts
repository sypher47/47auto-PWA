// Role types
export type UserRole = 'driver' | 'mechanic';

export interface User {
  role: UserRole;
  name: string;
  phone: string;
  profile?: DriverProfile | MechanicProfile;
}

export interface DriverProfile {
  vehicles: Vehicle[];
}

export interface MechanicProfile {
  nrcId: string;
  skills: string[];
  vehicleClasses: ('sedan' | 'suv')[];
  rating: number;
  completedJobs: number;
  isVerified: boolean;
  isOnline: boolean;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  plateNumber?: string;
  fuelType?: 'petrol' | 'diesel' | 'ev';
  odometer: number;
}

export interface NavItem {
  icon: string;
  label: string;
  path: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  partNumber: string;
  price: number;
  image: string;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  stockColor: string;
  fits: boolean;
  compareTo: string;
}

export interface Job {
  id: string;
  car: string;
  type: 'SUV' | 'Sedan' | 'Hatchback';
  payout: number;
  title: string;
  desc: string;
  tags: string[];
  timing: string;
  isNewCustomer?: boolean;
  isUrgent?: boolean;
  // New fields for job details
  location?: string;
  vin?: string;
  serviceRequirements?: string[];
  partsList?: string[];
  notes?: string;
  status?: 'open' | 'assigned' | 'in_progress' | 'completed';
}