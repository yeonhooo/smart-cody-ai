// Types for the Smart Cody AI application

export type ProductType = 'air_purifier' | 'water_purifier' | 'bidet' | 'mattress';

export type ProductStatus = 'excellent' | 'good' | 'fair' | 'needs_attention' | 'critical';

export type AppointmentStatus = 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export type ServiceType = 'regular_maintenance' | 'repair' | 'installation' | 'consultation';

export interface Product {
  id: string;
  type: ProductType;
  model: string;
  serialNumber: string;
  installDate: string;
  lastServiceDate: string;
  status: ProductStatus;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  address: string;
  products: Product[];
  membershipLevel: 'basic' | 'premium' | 'vip';
  notes?: string;
}

export interface ServiceHistory {
  id: string;
  customerId: string;
  productId: string;
  date: string;
  type: ServiceType;
  technician: string;
  description: string;
  partsReplaced: string[];
  duration: number; // minutes
  rating?: number;
}

export interface Appointment {
  id: string;
  customerId: string;
  customer: Customer;
  date: string;
  time: string;
  status: AppointmentStatus;
  type: ServiceType;
  estimatedDuration: number;
  priority: 'low' | 'medium' | 'high';
  notes?: string;
}

export interface Part {
  id: string;
  name: string;
  productTypes: ProductType[];
  stock: number;
  price: number;
  lifespan: number; // months
  description: string;
}

export interface AIPrediction {
  productId: string;
  productType: ProductType;
  status: ProductStatus;
  confidence: number;
  predictions: {
    issuesFound: string[];
    recommendedActions: string[];
    estimatedTimeRequired: number;
    urgencyLevel: 'low' | 'medium' | 'high';
  };
}

export interface AIRecommendation {
  customerId: string;
  recommendedParts: {
    partId: string;
    partName: string;
    reason: string;
    priority: 'low' | 'medium' | 'high';
  }[];
  recommendedServices: {
    service: string;
    reason: string;
    estimatedCost: number;
  }[];
  consultationScript: string[];
}
