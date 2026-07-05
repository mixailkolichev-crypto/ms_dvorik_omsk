export interface Review {
  id: string;
  author: string;
  avatar?: string;
  stars: number;
  date: string;
  text: string;
  tags?: string[];
  type: 'positive' | 'constructive';
  reply?: {
    author: string;
    text: string;
    date: string;
  };
}

export interface Service {
  id: string;
  name: string;
  category: 'treatment' | 'surgery' | 'hotel' | 'vaccination' | 'pharmacy' | 'diagnostic';
  price: string;
  numericPrice: number;
  unit: string;
  description: string;
  benefits?: string[];
  popular?: boolean;
}

export interface PharmacyItem {
  id: string;
  name: string;
  category: 'antibiotic' | 'vaccine' | 'post-op' | 'vitamin' | 'parasite' | 'hygiene' | 'treatment';
  price: number;
  unit: string;
  description: string;
  inStock: boolean;
  dosage: string;
}

export interface Booking {
  id: string;
  type: 'clinic' | 'hotel';
  clientName: string;
  clientPhone: string;
  petName: string;
  petType: 'cat' | 'dog_small' | 'dog_medium' | 'other';
  date: string;
  timeSlot?: string;
  serviceId?: string;
  hotelDays?: number;
  hotelCheckOut?: string;
  hotelAddons?: string[];
  totalCost: number;
  notes?: string;
  createdAt: string;
}
